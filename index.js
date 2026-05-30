function initQuickGallery() {
    // 1. الحارس: نفحص إذا دكمة الإرسال مال SillyTavern ظهرت لو بعدهي
    if ($('#send_but').length === 0) {
        // إذا بعدهي ما ظاهرة، ننتظر نص ثانية ونفحص مرة ثانية
        setTimeout(initQuickGallery, 500);
        return;
    }
    // 2. نتأكد أنو دكمتنا ما تنضاف مرتين (حماية إضافية)
    if ($('#quick_gallery_btn').length > 0) return;
    // 3. تصميم الدكمة (أيقونة معرض الصور)
    const galleryBtn = $('<div id="quick_gallery_btn" title="فتح المعرض" style="cursor: pointer; padding: 10px; display: flex; align-items: center; justify-content: center; color: var(--SmartThemeBodyColor); transition: 0.2s;"><i class="fa-solid fa-image fa-lg"></i></div>');

    // تأثير بسيط من تخلي الماوس عليها
    galleryBtn.hover(
        function() { $(this).css('color', 'var(--SmartThemeQuoteColor)'); },
        function() { $(this).css('color', 'var(--SmartThemeBodyColor)'); }
    );
    // 4. نحط الدكمة بصف دكمة الإرسال
    $('#send_but').before(galleryBtn);
    // 5. نسوي Input مخفي مخصص للصور بس (accept="image/*" هي اللي تفتح المعرض بالتلفون)
    const hiddenInput = $('<input type="file" accept="image/*" style="display: none;">');
    $('body').append(hiddenInput);
    // 6. من تدوس على الدكمة، يشتغل الـ Input المخفي
    galleryBtn.on('click', () => {
        hiddenInput.click();
    });
    // 7. الخدعة الماكرة: من تختار الصورة، نوهم SillyTavern أنك سحبتها وشمرتها بالشات
    hiddenInput.on('change', function(e) {
        if (this.files && this.files.length > 0) {
            const file = this.files[0];
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);

            // نصنع حدث "إفلات" (Drop) وهمي
            const dropEvent = new DragEvent('drop', {
                bubbles: true,
                cancelable: true,
                dataTransfer: dataTransfer
            });

            // نرمي الصورة على واجهة SillyTavern
            document.body.dispatchEvent(dropEvent);

            // نصفر الحقل علمود تكدر ترفع صور ثانية بعدين
            this.value = '';
        }
    });
}
// أول ما تحمل الصفحة، نشغل الحارس
$(document).ready(() => {
    initQuickGallery();
});
