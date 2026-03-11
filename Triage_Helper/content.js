chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    
    // عملية سحب البيانات من OFC
    if (request.action === "extract_ofc") {
        try {
            // (هذه الأكواد سيتم تعديلها بناءً على تصميم موقع OFC الحقيقي)
            let ssimCase = document.getElementById('ssim-element-id').innerText;
            let notes = document.getElementById('notes-element-id').innerText;
            
            // حفظ الداتا في الذاكرة
            chrome.storage.local.set({ ssim: ssimCase, techNotes: notes }, () => {
                sendResponse({ success: true });
            });
        } catch (error) {
            sendResponse({ success: false });
        }
        return true; 
    }

    // عملية ملء البيانات في Pega
    if (request.action === "fill_pega") {
        chrome.storage.local.get(['ssim', 'techNotes', 'currentDate'], (data) => {
            if (data.ssim) {
                // (هذه الأكواد سيتم تعديلها بناءً على تصميم موقع Pega الحقيقي)
                document.getElementById('pega-ssim-input-id').value = data.ssim;
                
                // مثال مبدئي لـ AA Comment باستخدام التاريخ المحدث
                let draftComment = `JEP ${data.currentDate} SUB \nNotes: ${data.techNotes}`;
                document.getElementById('pega-comments-box-id').value = draftComment;
                
                sendResponse({ success: true });
            }
        });
        return true;
    }
});
