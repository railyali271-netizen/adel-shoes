/* متجر عادل للأحذية — سلة وموديلات، من غير أي مكتبات. */
var SHOP = {"shop": "عادل للأحذية", "number": "201013281554", "products": [{"id": "p024", "name": "بابوج خيش فضي بسكوتة", "category": "closed", "price": 820, "sizes": [], "photo": "photos/p024.webp"}, {"id": "p023", "name": "بابوج شبك أسود", "category": "closed", "price": 780, "sizes": [], "photo": "photos/p023.webp"}, {"id": "p013", "name": "بابوج خيش أسود", "category": "closed", "price": 750, "sizes": [], "photo": "photos/p013.webp"}, {"id": "p060", "name": "كلوج كريمي بنعل دهبي", "category": "closed", "price": 650, "sizes": [], "photo": "photos/p060.webp"}, {"id": "p042", "name": "كلوج شامواه أسود", "category": "closed", "price": 640, "sizes": [], "photo": "photos/p042.webp"}, {"id": "p043", "name": "كلوج شامواه بني", "category": "closed", "price": 620, "sizes": [], "photo": "photos/p043.webp"}, {"id": "p061", "name": "كلوج جلد أسود", "category": "closed", "price": 600, "sizes": [], "photo": "photos/p061.webp"}, {"id": "p070", "name": "شبشب نمري بحزام لامع", "category": "slides", "price": 300, "sizes": [], "photo": "photos/p070.webp"}, {"id": "p003", "name": "شبشب بطريق فروه", "category": "slides", "price": 300, "sizes": [], "photo": "photos/p003.webp"}, {"id": "p018", "name": "شبشب أبيض بحزام لامع", "category": "slides", "price": 280, "sizes": [], "photo": "photos/p018.webp"}, {"id": "p021", "name": "شبشب فروه بيج", "category": "slides", "price": 260, "sizes": [], "photo": "photos/p021.webp"}, {"id": "p017", "name": "شبشب فروه وردي", "category": "slides", "price": 250, "sizes": [], "photo": "photos/p017.webp"}, {"id": "p020", "name": "شبشب فروه أسود", "category": "slides", "price": 250, "sizes": [], "photo": "photos/p020.webp"}, {"id": "p049", "name": "صندل بني بحزامين لامعين", "category": "sandals", "price": 380, "sizes": [], "photo": "photos/p049.webp"}, {"id": "p052", "name": "صندل أسود بحزامين لامعين", "category": "sandals", "price": 360, "sizes": [], "photo": "photos/p052.webp"}, {"id": "p056", "name": "صندل فوم أبيض", "category": "sandals", "price": 320, "sizes": [], "photo": "photos/p056.webp"}, {"id": "p033", "name": "شبشب أرنب فروه وردي", "category": "kids", "price": 220, "sizes": [], "photo": "photos/p033.webp"}, {"id": "p035", "name": "شبشب قطة فروه نبيتي", "category": "kids", "price": 200, "sizes": [], "photo": "photos/p035.webp"}, {"id": "p057", "name": "شبشب قطة أسود", "category": "kids", "price": 180, "sizes": [], "photo": "photos/p057.webp"}, {"id": "p047", "name": "شنطة كتف جلد نبيتي", "category": "bags", "price": 650, "sizes": [], "photo": "photos/p047.webp"}, {"id": "p045", "name": "شنطة كتف جلد بني", "category": "bags", "price": 620, "sizes": [], "photo": "photos/p045.webp"}, {"id": "p046", "name": "شنطة كتف جلد أبيض", "category": "bags", "price": 600, "sizes": [], "photo": "photos/p046.webp"}, {"id": "p044", "name": "كلوج شامواه رمادي", "category": "closed", "price": 660, "sizes": [], "photo": "photos/p044.webp"}, {"id": "p025", "name": "شبشب شبك أسود", "category": "slides", "price": 540, "sizes": [], "photo": "photos/p025.webp"}, {"id": "p032", "name": "شبشب قطن كريمي", "category": "slides", "price": 560, "sizes": [], "photo": "photos/p032.webp"}, {"id": "p073", "name": "شبشب كروكس أحمر", "category": "slides", "price": 520, "sizes": [], "photo": "photos/p073.webp"}]};

(function () {
    var byId = {};
    SHOP.products.forEach(function (product) {
        byId[product.id] = product;
    });

    var KEY = 'adel-cart-v1';
    var PREFIX = 'adel-cart:';
    var lines = [];
    var sent = false;

    /* التخزين: بنجرّب localStorage وبعده sessionStorage وبعده window.name،
       عشان السلة تفضل موجودة لو المتصفح رافض نوع منهم. */
    function readRaw() {
        try {
            var value = window.localStorage.getItem(KEY);
            if (value) return value;
        } catch (error) {}
        try {
            var value2 = window.sessionStorage.getItem(KEY);
            if (value2) return value2;
        } catch (error) {}
        try {
            if (window.name && window.name.indexOf(PREFIX) === 0) {
                return decodeURIComponent(window.name.slice(PREFIX.length));
            }
        } catch (error) {}
        return null;
    }

    function writeRaw(value) {
        try {
            window.localStorage.setItem(KEY, value);
            return;
        } catch (error) {}
        try {
            window.sessionStorage.setItem(KEY, value);
            return;
        } catch (error) {}
        try {
            window.name = PREFIX + encodeURIComponent(value);
        } catch (error) {}
    }

    function readCart() {
        var raw = readRaw();
        if (!raw) return [];
        try {
            var parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed
                .filter(function (line) {
                    return line && typeof line.id === 'string' && byId[line.id];
                })
                .map(function (line) {
                    var qty = Math.max(1, Math.min(20, Number(line.qty) || 1));
                    return { id: line.id, qty: qty };
                });
        } catch (error) {
            return [];
        }
    }

    function save() {
        writeRaw(JSON.stringify(lines));
    }

    function egp(value) {
        return value + ' ج.م';
    }

    function count() {
        return lines.reduce(function (sum, line) {
            return sum + line.qty;
        }, 0);
    }

    function total() {
        return lines.reduce(function (sum, line) {
            var product = byId[line.id];
            return sum + (product ? product.price * line.qty : 0);
        }, 0);
    }

    function cartLink() {
        var rows = lines
            .map(function (line) {
                var product = byId[line.id];
                if (!product) return '';
                return '• ' + product.name + ' × ' + line.qty + ' — ' + egp(product.price * line.qty);
            })
            .filter(Boolean);
        var text = [
            'السلام عليكم، عايز أطلب من ' + SHOP.shop + ':',
            rows.join('\n'),
            'الإجمالي التقديري: ' + egp(total()),
            'الأسعار مبدئية، والسعر النهائي والتوصيل بنأكدهم في الشات.',
        ].join('\n');
        return 'https://wa.me/' + SHOP.number + '?text=' + encodeURIComponent(text);
    }

    var sheet = document.getElementById('sheet');
    var sheetList = document.getElementById('sheetList');
    var sheetEmpty = document.getElementById('sheetEmpty');
    var sheetFoot = document.getElementById('sheetFoot');
    var sheetTotal = document.getElementById('sheetTotal');
    var sheetTitle = document.getElementById('sheetTitle');
    var sendBtn = document.getElementById('sendBtn');
    var clearBtn = document.getElementById('clearBtn');
    var cartCount = document.getElementById('cartCount');
    var barText = document.getElementById('barText');
    var barTotal = document.getElementById('barTotal');
    var barBtn = document.getElementById('barBtn');
    var KIND = 'a';

    function row(product, qty) {
        var li = document.createElement('li');
        li.className = KIND + '-sheet-row';

        var img = document.createElement('img');
        img.src = product.photo;
        img.alt = '';
        img.width = KIND === 'a' ? 80 : 64;
        img.height = KIND === 'a' ? 100 : 80;
        img.loading = 'lazy';

        var info = document.createElement('div');
        info.className = KIND + '-sheet-info';

        var name = document.createElement('p');
        name.className = KIND + '-sheet-name';
        name.textContent = product.name;

        var price = document.createElement('p');
        price.className = KIND + '-sheet-price';
        price.textContent = egp(product.price);

        var qtyBox = document.createElement('div');
        qtyBox.className = KIND + '-qty';
        var minus = document.createElement('button');
        minus.type = 'button';
        minus.setAttribute('aria-label', KIND === 'a' ? 'قلل الكمية' : 'قلل');
        minus.textContent = '−';
        minus.addEventListener('click', function () {
            changeQty(product.id, -1);
        });
        var amount = document.createElement('span');
        amount.textContent = qty;
        var plus = document.createElement('button');
        plus.type = 'button';
        plus.setAttribute('aria-label', KIND === 'a' ? 'زود الكمية' : 'زود');
        plus.textContent = '+';
        plus.addEventListener('click', function () {
            changeQty(product.id, 1);
        });
        qtyBox.appendChild(minus);
        qtyBox.appendChild(amount);
        qtyBox.appendChild(plus);

        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(qtyBox);

        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = KIND + '-sheet-remove';
        remove.textContent = 'شيل';
        remove.addEventListener('click', function () {
            removeLine(product.id);
        });

        li.appendChild(img);
        li.appendChild(info);
        li.appendChild(remove);
        return li;
    }

    function render() {
        var items = count();
        var sum = total();

        if (cartCount) {
            cartCount.textContent = KIND === 'a' ? String(items) : String(items);
            cartCount.className = KIND === 'a' ? (items > 0 ? 'a-cart-count is-on' : 'a-cart-count') : items > 0 ? 'b-badge is-on' : 'b-badge';
        }

        if (barText) barText.textContent = items > 0 ? items + ' في السلة' : 'السلة فاضية';
        if (barTotal) {
            barTotal.textContent = items > 0 ? egp(sum) : '';
            barTotal.hidden = items === 0;
        }
        if (barBtn) barBtn.textContent = items > 0 ? 'كمّل الطلب' : 'شوف السلة';

        sheetList.innerHTML = '';
        lines.forEach(function (line) {
            var product = byId[line.id];
            if (product) sheetList.appendChild(row(product, line.qty));
        });

        sheetEmpty.hidden = lines.length > 0;
        sheetFoot.hidden = lines.length === 0;
        if (sheetTitle && KIND === 'b') sheetTitle.textContent = 'السلة (' + lines.length + ')';
        sheetTotal.textContent = egp(sum);
        sendBtn.href = cartLink();

        if (lines.length === 0) sent = false;
        clearBtn.hidden = !sent;

        save();
    }

    function add(id) {
        var existing = null;
        for (var i = 0; i < lines.length; i++) {
            if (lines[i].id === id) existing = lines[i];
        }
        if (existing) {
            existing.qty = Math.min(20, existing.qty + 1);
        } else {
            lines.push({ id: id, qty: 1 });
        }
        render();
    }

    function changeQty(id, delta) {
        lines = lines
            .map(function (line) {
                if (line.id !== id) return line;
                return { id: line.id, qty: Math.min(20, line.qty + delta) };
            })
            .filter(function (line) {
                return line.qty > 0;
            });
        render();
    }

    function removeLine(id) {
        lines = lines.filter(function (line) {
            return line.id !== id;
        });
        render();
    }

    function openSheet() {
        if (!sheet) return;
        if (!sheet.open) {
            if (typeof sheet.showModal === 'function') {
                try {
                    sheet.showModal();
                } catch (error) {
                    sheet.setAttribute('open', '');
                }
            } else {
                sheet.setAttribute('open', '');
            }
        }
    }

    function closeSheet() {
        if (!sheet) return;
        if (sheet.open && typeof sheet.close === 'function') {
            sheet.close();
        } else {
            sheet.removeAttribute('open');
        }
    }

    document.getElementById('cartBtn').addEventListener('click', openSheet);
    barBtn.addEventListener('click', openSheet);
    document.getElementById('sheetClose').addEventListener('click', closeSheet);
    sheet.addEventListener('cancel', function (event) {
        event.preventDefault();
        closeSheet();
    });

    sendBtn.addEventListener('click', function () {
        sent = true;
        clearBtn.hidden = false;
    });

    clearBtn.addEventListener('click', function () {
        lines = [];
        sent = false;
        render();
        closeSheet();
    });

    document.querySelectorAll('[data-add]').forEach(function (button) {
        button.addEventListener('click', function () {
            var id = button.getAttribute('data-add');
            add(id);
            var label = button.textContent;
            button.textContent = 'في السلة ✓';
            button.classList.add('is-added');
            window.setTimeout(function () {
                button.textContent = label === 'في السلة ✓' ? 'أضف للسلة' : label;
                button.classList.remove('is-added');
            }, 1500);
        });
    });

    /* ---- فلترة الأقسام ---- */
    var grid = document.getElementById('grid');
    var cards = [].slice.call(grid.querySelectorAll('[data-reveal]'));
    var modelsCount = document.getElementById('modelsCount');
    var observer = null;

    function revealVisible() {
        var visible = cards.filter(function (card) {
            return !card.hidden;
        });
        if (!('IntersectionObserver' in window)) {
            visible.forEach(function (card) {
                card.classList.add('is-in');
            });
            return;
        }
        if (observer) observer.disconnect();
        var vh = window.innerHeight || 800;
        visible.forEach(function (card) {
            card.classList.remove('is-in');
            if (card.getBoundingClientRect().top > vh * 0.92) card.classList.add('is-pending');
        });
        observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var el = entry.target;
                        el.classList.remove('is-pending');
                        el.classList.add('is-in');
                        observer.unobserve(el);
                    }
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );
        visible.forEach(function (card) {
            observer.observe(card);
        });
    }

    // شبكة أمان: لو المتصفح مابيدعمش IntersectionObserver أو مافيش سكرول،
    // الكروت اللي في الشاشة بتظهر على طول.
    function revealInView() {
        var vh = window.innerHeight || 800;
        cards.forEach(function (card) {
            if (card.hidden || !card.classList.contains('is-pending')) return;
            if (card.getBoundingClientRect().top < vh * 0.95) {
                card.classList.remove('is-pending');
                card.classList.add('is-in');
            }
        });
    }

    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView);
    window.setTimeout(revealInView, 800);

    document.querySelectorAll('[data-cat]').forEach(function (chip) {
        chip.addEventListener('click', function () {
            var cat = chip.getAttribute('data-cat');
            document.querySelectorAll('[data-cat]').forEach(function (other) {
                var active = other === chip;
                other.classList.toggle('is-active', active);
                if (other.hasAttribute('aria-selected')) other.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            var shown = 0;
            cards.forEach(function (card) {
                var match = cat === 'all' || card.getAttribute('data-cat') === cat;
                card.hidden = !match;
                if (match) shown += 1;
            });
            if (modelsCount) modelsCount.textContent = shown + ' موديل';
            revealVisible();
        });
    });

    /* ---- ظهور الصور بنعومة ---- */
    document.querySelectorAll('img').forEach(function (img) {
        var mark = function () {
            img.classList.add('is-loaded');
        };
        if (img.complete) mark();
        else img.addEventListener('load', mark, { once: true });
    });

    lines = readCart();
    render();
    revealVisible();
})();
