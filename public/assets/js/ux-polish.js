
(function () {
    'use strict';

    function qs(selector, root) { return (root || document).querySelector(selector); }
    function qsa(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

    qsa('input[type="email"], input[name="email"]').forEach(function (input) {
        var wrap = input.closest('.ux-field') || input.parentElement;
        if (wrap && !wrap.querySelector('.ux-valid-mark')) {
            wrap.classList.add('ux-field');
            var mark = document.createElement('span');
            mark.className = 'ux-valid-mark';
            mark.textContent = '✓';
            wrap.appendChild(mark);
        }
        input.addEventListener('input', function () {
            var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
            input.classList.toggle('is-valid', valid);
            input.classList.toggle('is-invalid', input.value.length > 0 && !valid);
            if (wrap) wrap.classList.toggle('valid', valid);
        });
    });

    qsa('form').forEach(function (form) {
        var required = qsa('[required]', form);
        var submit = qs('button[type="submit"], input[type="submit"]', form);
        if (!required.length || !submit) return;

        function validate() {
            var ok = required.every(function (field) { return field.checkValidity(); });
            submit.disabled = !ok;
            submit.title = ok ? '' : 'Fill all fields to continue';
        }

        required.forEach(function (field) {
            field.addEventListener('input', validate);
            field.addEventListener('change', validate);
        });

        form.addEventListener('submit', function (e) {
            var invalid = required.find(function (field) { return !field.checkValidity(); });
            if (invalid) {
                e.preventDefault();
                invalid.focus();
                invalid.classList.add('is-invalid');
            }
        });

        validate();
    });

    qsa('.add-to-cart, .cart-btn, [data-add-to-cart]').forEach(function (button) {
        button.addEventListener('click', function () {
            var old = button.innerHTML;
            button.innerHTML = '✓ Added';
            button.disabled = true;

            qsa('.cart-count, .badge').forEach(function (badge) {
                var value = parseInt(badge.textContent, 10);
                if (!isNaN(value)) badge.textContent = value + 1;
            });

            setTimeout(function () {
                button.innerHTML = old;
                button.disabled = false;
            }, 1800);
        });
    });

    qsa('form[action*="search"], .search-box').forEach(function (form) {
        form.addEventListener('submit', function () {
            var note = document.createElement('div');
            note.className = 'mt-16 text-sm text-gray-500';
            note.textContent = 'Finding results (2 sec)';
            form.appendChild(note);
        });
    });
})();

document.addEventListener('DOMContentLoaded', function () {
    var checkbox = document.getElementById('useDifferentAddress');
    var fields = document.getElementById('shippingAddressFields');
    if (checkbox && fields) {
        checkbox.addEventListener('change', function () {
            fields.classList.toggle('d-none', !checkbox.checked);
        });
    }
});
