jQuery(async () => {
    // 1. تصميم الدكمة (أيقونة معرض الصور)
    const galleryBtn = $('<div id="quick_gallery_btn" title="فتح المعرض" style="cursor: pointer; padding: 10px; display: flex; align-items: center; justify-content: center; color: var(--SmartThemeBodyColor); transition: 0.2s;"><i class="fa-solid fa-image fa-lg"></i></div>');
    // تأثير بسيط من تخلي الماوس عليها
    galleryBtn.hover(
        function() { $(this).css('color', 'var(--SmartThemeQuoteColor)'); },
        function() { $(this).css('color', 'var(--SmartThemeBodyColor)'); }
    );
    // 2. نحط الدكمة بصف دكمة الإرسال (Send Button)
    $('#send_but').before(galleryBtn);
    // 3. نسوي Input مخفي مخصص للصور بس (accept="image/*" هي اللي تفتح المعرض بالتلفون)
    const hiddenInput = $('<input type="file" accept="image/*" style="display: none;">');
    $('body').append(hiddenInput);
    // 4. من تدوس على الدكمة، يشتغل الـ Input المخفي
    galleryBtn.on('click', () => {
        hiddenInput.click();
    });
    // 5. الخدعة الماكرة: من تختار الصورة، نوهم SillyTavern أنك سحبتها وشمرتها بالشات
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
});