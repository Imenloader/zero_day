// جلب التاريخ من API بتوقيت أمريكا
async function getUSDate() {
    try {
        let response = await fetch('http://worldtimeapi.org/api/timezone/America/New_York');
        let data = await response.json();
        let dateObj = new Date(data.datetime);
        return `${dateObj.getMonth() + 1}/${dateObj.getDate()}`; // format: mm/dd
    } catch (error) {
        // بديل احتياطي لو الـ API معلق
        let dateObj = new Date();
        return dateObj.toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'numeric', day: 'numeric' });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    // عرض التاريخ بمجرد فتح الإضافة
    const usDate = await getUSDate();
    document.getElementById('date-display').innerText = usDate;
    
    // حفظ التاريخ في ذاكرة المتصفح لاستخدامه في الـ AA comments لاحقاً
    chrome.storage.local.set({ currentDate: usDate });
});

// إرسال أمر سحب البيانات
document.getElementById('extract-btn').addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {action: "extract_ofc"}, (response) => {
            if (response && response.success) {
                document.getElementById('status-msg').innerText = "✅ تم سحب البيانات بنجاح!";
            } else {
                document.getElementById('status-msg').innerText = "❌ تأكد أنك في صفحة OFC.";
            }
        });
    });
});

// إرسال أمر ملء البيانات
document.getElementById('fill-btn').addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, {action: "fill_pega"}, (response) => {
            if (response && response.success) {
                document.getElementById('status-msg').innerText = "✅ تم ملء البيانات في Pega!";
            }
        });
    });
});
