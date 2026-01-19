//-----------for reset in gear button------------------------
document.addEventListener('DOMContentLoaded', function () {

    var themeBtns = document.querySelectorAll('.theme-toggle-button');
    var html = document.documentElement;
    var savedTheme = localStorage.getItem('theme');
    var darkMode = savedTheme === 'dark' 

    //-------------------for apply the theme (change in local storage)-----------------
    function applyTheme(darkMode) {
        if (darkMode) {
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            html.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }

        for (var i = 0; i < themeBtns.length; i++) {
            themeBtns[i].setAttribute(
                'aria-pressed',
                darkMode ? 'true' : 'false'
            );
        }
    }

    //-------------------for toggle the theme (change in UI)-----------------
    function toggleTheme() {
        var darkMode = html.classList.contains('dark');
        applyTheme(!darkMode);
    }
    var savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        applyTheme(true);
    } else {
        applyTheme(false);
    }
    for (var i = 0; i < themeBtns.length; i++) {
        themeBtns[i].addEventListener('click', toggleTheme);
    }


    //-----------for scroll to top and header shadow in nav-----------------
    var header = document.getElementById('header');
    var scrollToTopBtn = document.getElementById('scroll-to-top');
    var sections = document.querySelectorAll('section');
    var navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.remove('opacity-0', 'invisible');
            scrollToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollToTopBtn.classList.remove('opacity-100', 'visible');
            scrollToTopBtn.classList.add('opacity-0', 'invisible');
        }


        //-------for scroll spy for setting current section---------
        var current = '';
        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            var sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        }


        //-------for scroll spy change color of current section---------
        for (var j = 0; j < navLinks.length; j++) {
            var link = navLinks[j];
            link.classList.remove('text-primary');
            link.classList.add('text-slate-600', 'dark:text-slate-300');
            if (link.getAttribute('href').indexOf(current) !== -1 && current !== '') {
                link.classList.remove('text-slate-600', 'dark:text-slate-300');
                link.classList.add('text-primary');
            }
        }
    });


    //-------for scroll to top---------
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    //-------for smooth scroll when pressing in any link---------
    for (var i = 0; i < navLinks.length; i++) {
        (function (index) {
            var link = navLinks[index];
            link.addEventListener('click', function (e) {
                e.preventDefault();
                var scopeId = link.getAttribute('href');
                document.querySelector(scopeId).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        })(i);
    }

    //--------for settings sidebar--------------
    var gearBtn = document.getElementById('settings-toggle');
    var sidebar = document.getElementById('settings-sidebar');
    var closeBtn = document.getElementById('close-settings');
    var resetBtn = document.getElementById('reset-settings');

    function gearSettings() {
        var isClosed = sidebar.classList.contains('translate-x-full');
        var icon = gearBtn.querySelector('i');

        if (isClosed) {
            sidebar.classList.remove('translate-x-full');
            gearBtn.setAttribute('aria-expanded', 'true');
            gearBtn.style.right = '20rem';
            icon.style.transform = 'rotate(180deg)';
        } else {
            sidebar.classList.add('translate-x-full');
            gearBtn.setAttribute('aria-expanded', 'false');
            gearBtn.style.right = '0';
            icon.style.transform = 'rotate(0deg)';
        }
    }
    gearBtn.addEventListener('click', gearSettings);
    closeBtn.addEventListener('click', gearSettings);
    var fontBtns = document.querySelectorAll('.font-option');
    for (var i = 0; i < fontBtns.length; i++) {
        (function (index) {
            var btn = fontBtns[index];
            btn.addEventListener('click', function () {
                for (var t = 0; t < fontBtns.length; t++) {
                    var b = fontBtns[t];
                    b.setAttribute('aria-checked', 'false');
                    b.classList.remove('active', 'border-primary', 'bg-primary/5');
                }
                btn.setAttribute('aria-checked', 'true');
                btn.classList.add('active', 'border-primary', 'bg-primary/5');

                var font = btn.getAttribute('data-font');
                document.body.classList.remove('font-alexandria', 'font-cairo', 'font-tajawal');
                document.body.classList.add('font-' + font);
                localStorage.setItem('font', font);
            });
        })(i);
    }

    //--------for theme colors--------------
    var colors = [
        { name: 'Cyan',    primary: '#06b6d4', secondary: '#3b82f6', accent: '#0ea5e9' },
        { name: 'Emerald', primary: '#10b981', secondary: '#3b82f6', accent: '#059669' },
        { name: 'Rose',    primary: '#f43f5e', secondary: '#d946ef', accent: '#e11d48' },
        { name: 'Violet',  primary: '#8b5cf6', secondary: '#d946ef', accent: '#7c3aed' },
        { name: 'Orange',  primary: '#f97316', secondary: '#ef4444', accent: '#ea580c' },
        { name: 'Red',     primary: '#ef4444', secondary: '#b91c1c', accent: '#dc2626' }
    ];
    var mycolor = document.getElementById('theme-colors-grid');
    var savedColor = JSON.parse(localStorage.getItem('themeColor') || 'null');

    function applyColorTheme(color, btn) {
        var root = document.documentElement;
        root.style.setProperty('--color-primary', color.primary);
        root.style.setProperty('--color-secondary', color.secondary);
        root.style.setProperty('--color-accent', color.accent);
        var allBtns = mycolor.querySelectorAll('.color-option');
        for (var i = 0; i < allBtns.length; i++) {
            allBtns[i].style.transform = 'scale(1)';
            allBtns[i].style.boxShadow = 'none';
        }
        if (btn) {
            var darkMode = root.classList.contains('dark');
            var offsetColor = darkMode ? '#0f172a' : '#ffffff';

            btn.style.transform = 'scale(1.1)';
            btn.style.boxShadow =
                '0 0 0 3px ' + offsetColor + ', 0 0 0 6px ' + color.primary;
        }
        localStorage.setItem('themeColor', JSON.stringify(color));
    }
    for (var i = 0; i < colors.length; i++) {
        (function (index) {
            var color = colors[index];
            var btn = document.createElement('button');
            btn.className = 'color-option w-12 h-12 rounded-full transition-all duration-300 flex items-center justify-center';
            btn.setAttribute('aria-label', 'Change theme to ' + color.name);
            var inner = document.createElement('div');
            inner.className = 'w-full h-full rounded-full shadow-sm';
            inner.style.background =
                'linear-gradient(to bottom right, ' +
                color.primary + ', ' + color.secondary + ')';
            btn.appendChild(inner);
            btn.addEventListener('click', function () {
                applyColorTheme(color, btn);
            });
            if (
                (savedColor && savedColor.name === color.name) ||
                (!savedColor && index === 0)
            ) {
                setTimeout(function () {
                    applyColorTheme(color, btn);
                }, 0);
            }
            mycolor.appendChild(btn);
        })(i);
    }


    //--------for mobile menu for responsive--------------
    var burgerListBtn = document.getElementById('mobile-menu-btn');
    var mobileMenu = document.getElementById('mobile-menu');

    if (burgerListBtn && mobileMenu) {
        burgerListBtn.addEventListener('click', function () {
            if (mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
            }
        });
        var mobileLinks = mobileMenu.querySelectorAll('a');
        for (var i = 0; i < mobileLinks.length; i++) {
            mobileLinks[i].addEventListener('click', function () {
                mobileMenu.classList.add('hidden');
            });
        }
    }

    //--------for font saved in localS--------------
    var myFont = localStorage.getItem('font');
    if (myFont) {
        var fontBtn = document.querySelector('[data-font="' + myFont + '"]');
        if (fontBtn) fontBtn.click();
    }

    //--------for reset settings in gear btn--------------
    resetBtn.addEventListener('click', function () {
        localStorage.clear();
        window.location.reload();
    });

    //-------for portfolio filter---------
    var filterBtns = document.querySelectorAll('.portfolio-filter');
    var items = document.querySelectorAll('.portfolio-item');
    for (var i = 0; i < filterBtns.length; i++) {
        (function (myIndex) {
            var btn = filterBtns[myIndex];
            btn.addEventListener('click', function () {
                for (var j = 0; j < filterBtns.length; j++) {
                    var b = filterBtns[j];
                    b.classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
                    b.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
                }
                btn.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
                btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
                var valueOfFilter = btn.getAttribute('data-filter');
                for (var k = 0; k < items.length; k++) {
                    var item = items[k];
                    if (valueOfFilter === 'all' || item.getAttribute('data-category') === valueOfFilter) {
                        item.style.display = 'block';
                        item.animate([
                            { transform: 'scale(0.5)', opacity: 0 },
                            { transform: 'scale(1)', opacity: 1 }
                        ], {
                            duration: 300,
                            easing: 'ease-out'
                        });
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        })(i);
    }

    //-------for testimonials carousel---------
    var carousel = document.getElementById('testimonials-carousel');
    var nextBtn = document.getElementById('next-testimonial');
    var prevBtn = document.getElementById('prev-testimonial');
    var carouselBtnsBelow = document.querySelectorAll('.carousel-indicator');
    var currentIndex = 0;
    var totalItems = document.querySelectorAll('.testimonial-card').length;

    function updateCarousel() {
        var visibleItems;
        if (window.innerWidth >= 1024) {
            visibleItems = 3;
        } else if (window.innerWidth >= 640) {
            visibleItems = 2;
        } else {
            visibleItems = 1;
        }

        var maxIndex = totalItems - visibleItems;
        if (maxIndex < 0) maxIndex = 0;

        if (currentIndex > maxIndex) currentIndex = 0;
        if (currentIndex < 0) currentIndex = maxIndex;

        var itemWidth = 100 / visibleItems;
        var isRTL = document.documentElement.dir === 'rtl';
        var direction = isRTL ? 1 : -1;

        var translateValue = (currentIndex * itemWidth) * direction;
        carousel.style.transform = 'translateX(' + translateValue + '%)';

        for (var i = 0; i < carouselBtnsBelow.length; i++) {
            var dot = carouselBtnsBelow[i];
            if (i === currentIndex) {
                dot.classList.add('bg-accent', 'scale-125');
                dot.classList.remove('bg-slate-400', 'dark:bg-slate-600');
                dot.setAttribute('aria-selected', 'true');
            } else {
                dot.classList.remove('bg-accent', 'scale-125');
                dot.classList.add('bg-slate-400', 'dark:bg-slate-600');
                dot.setAttribute('aria-selected', 'false');
            }
        }
    }

    //--------for next btn in slider--------------
    nextBtn.addEventListener('click', function () {
        currentIndex++;
        updateCarousel();
    });


    //--------for prev btn in slider--------------
    prevBtn.addEventListener('click', function () {
        currentIndex--;
        updateCarousel();
    });


    //--------for btns in slider active--------------
    for (var i = 0; i < carouselBtnsBelow.length; i++) {
        (function (myIndex) {
            var dot = carouselBtnsBelow[myIndex];
            dot.addEventListener('click', function () {
                currentIndex = myIndex;
                updateCarousel();
            });
        })(i);
    }
    window.addEventListener('resize', function () {
        currentIndex = 0;
        updateCarousel();
    });
    updateCarousel();


    //--------for contact form--------------
    var form = document.querySelector('form[aria-label="نموذج التواصل"]');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            var oldText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> جاري الإرسال...';
            btn.disabled = true;
            setTimeout(function () {
                btn.innerHTML = '<i class="fa-solid fa-check me-2"></i> تم الإرسال بنجاح!';
                btn.classList.remove('from-primary', 'to-secondary');
                btn.classList.add('bg-emerald-500');
                form.reset();
                setTimeout(function () {
                    btn.innerHTML = oldText;
                    btn.classList.add('from-primary', 'to-secondary');
                    btn.classList.remove('bg-emerald-500');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    //--------for custom select in form--------------
    var selects = document.querySelectorAll('.custom-select-wrapper');
    for (var i = 0; i < selects.length; i++) {
        (function (selectIndex) {
            var selectWrap = selects[selectIndex];
            var select = selectWrap.querySelector('.custom-select');
            var options = selectWrap.querySelector('.custom-options');
            var optionItems = selectWrap.querySelectorAll('.custom-option');
            var selectedText = selectWrap.querySelector('.selected-text');

            select.addEventListener('click', function () {
                options.classList.toggle('hidden');
                select.setAttribute('aria-expanded', !options.classList.contains('hidden'));
            });
            for (var j = 0; j < optionItems.length; j++) {
                (function (optionIndex) {
                    var item = optionItems[optionIndex];
                    item.addEventListener('click', function () {
                        selectedText.textContent = item.textContent.trim();
                        selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
                        selectedText.classList.add('text-slate-800', 'dark:text-white');
                        options.classList.add('hidden');
                        select.setAttribute('aria-expanded', 'false');
                    });
                })(j);
            }
            document.addEventListener('click', function (e) {
                if (!selectWrap.contains(e.target)) {
                    options.classList.add('hidden');
                    select.setAttribute('aria-expanded', 'false');
                }
            });
        })(i);
    }
});
