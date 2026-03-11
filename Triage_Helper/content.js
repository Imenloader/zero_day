chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    
    // عملية سحب البيانات من OFC
    if (request.action === "extract_ofc") {
        try {
            // استخراج البيانات من صفحة OFC بناءً على المعرفات الحقيقية
            let ssimCase = document.getElementById('id_index_5')?.innerText || "";
            let customerName = document.getElementById('id_index_7')?.innerText || "";
            let customerAddress = document.getElementById('id_index_13')?.innerText || "";
            
            // استخراج الملاحظات من الجدول
            let notesTable = document.getElementById('notes_details_without_attachments_body');
            let notesText = "";
            
            if (notesTable) {
                // البحث عن عمود "Notes" في الجدول (العمود الثاني عادةً)
                let rows = notesTable.querySelectorAll('tr');
                for (let i = 1; i < rows.length; i++) { // نبدأ من 1 لتخطي عناوين الأعمدة
                    let cells = rows[i].querySelectorAll('td');
                    if (cells.length >= 2) {
                        let actionNeeded = cells[0]?.innerText.trim() || "";
                        let noteContent = cells[1]?.innerText.trim() || "";
                        if (noteContent) {
                            notesText += `[${actionNeeded}]: ${noteContent}\n`;
                        }
                    }
                }
            }
            
            // حفظ الداتا في الذاكرة
            chrome.storage.local.set({ 
                ssim: ssimCase, 
                customerName: customerName,
                customerAddress: customerAddress,
                techNotes: notesText 
            }, () => {
                sendResponse({ success: true });
            });
        } catch (error) {
            console.error("Error extracting OFC data:", error);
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
