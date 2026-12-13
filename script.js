document.addEventListener("DOMContentLoaded", function () {

    var buttons = document.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll(".product-col");

    // category ke hisab se products dikhao / chupao
    function showCategory(cat) {
        items.forEach(function (item) {
            var show = (cat === "all" || item.dataset.cat === cat);
            item.classList.toggle("d-none", !show);
        });

        buttons.forEach(function (btn) {
            btn.classList.toggle("active", btn.dataset.filter === cat);
        });
    }

    // button dabane par filter
    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            showCategory(btn.dataset.filter);
        });
    });

    // menu se aae (fashion.html?cat=men) to wahi category khule
    var cat = new URLSearchParams(location.search).get("cat");
    showCategory(cat || "all");
});


document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. Cart (localStorage mein save hota hai) ---------- */
    var CART_KEY = "citymall_cart";

    function getCart() {
        try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
        catch (e) { return []; }
    }
    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    // navbar ke Cart ka number (saari quantity ka total)
    function updateBadge() {
        var badge = document.getElementById("cartCount");
        if (!badge) { return; }
        var total = getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
        badge.textContent = total;
    }
    updateBadge();

    // "Add to cart" button (naye banay hue cards par bhi chalta hai)
    document.addEventListener("click", function (e) {
        var btn = e.target.closest(".add-cart");
        if (!btn) { return; }

        var card = btn.closest(".card");
        if (!card) { return; }

        // naam
        var nameEl = card.querySelector(".card-title");
        var name = nameEl ? nameEl.textContent.trim() : "Product";

        // qeemat: pehla $ wala number
        var priceEl = card.querySelector(".price");
        var priceText = priceEl ? priceEl.textContent : card.textContent;
        var match = priceText.match(/\$\s*([\d,.]+)/);
        var price = match ? parseFloat(match[1].replace(/,/g, "")) : 0;

        // icon (emoji) ya default
        var iconEl = card.querySelector(".product-img");
        var icon = iconEl ? iconEl.textContent.trim() : "\u{1F6D2}";

        // cart mein pehle se ho to quantity barhao, warna nayi item
        var cart = getCart();
        var found = cart.find(function (item) { return item.name === name; });
        if (found) {
            found.qty++;
        } else {
            cart.push({ name: name, price: price, icon: icon, qty: 1 });
        }
        saveCart(cart);
        updateBadge();

        // button par thori der "Added"
        var oldText = btn.textContent;
        btn.textContent = "Added \u2713";
        setTimeout(function () { btn.textContent = oldText; }, 1000);
    });

    /* ---------- 2. Live search (usi page ke products filter) ---------- */
    var input = document.getElementById("searchInput");
    var items = document.querySelectorAll(".product-col");
    var noResult = document.getElementById("noResult");

    if (input && items.length) {
        input.addEventListener("input", function () {
            var text = input.value.toLowerCase().trim();
            var shown = 0;

            items.forEach(function (item) {
                var titleEl = item.querySelector(".card-title");
                var title = titleEl ? titleEl.textContent.toLowerCase() : "";
                var match = title.includes(text);
                item.style.display = match ? "" : "none";
                if (match) { shown++; }
            });

            if (noResult) { noResult.classList.toggle("d-none", shown > 0); }
        });
    }

    /* ---------- 3. Active menu link ---------- */
    var page = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#mallNav .navbar-nav > li > a.nav-link").forEach(function (link) {
        if (link.getAttribute("href") === page) {
            link.classList.add("active");
        }
    });
});
