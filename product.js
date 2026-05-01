/* ========================================================
   PRODUCT PAGE — INTERACTIVE FEATURES
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========== THUMBNAIL GALLERY ==========
    const mainImg = document.getElementById('pdMainImg');
    const thumbs = document.querySelectorAll('.pd-thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            const newSrc = thumb.dataset.img;
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = newSrc;
                mainImg.style.opacity = '1';
            }, 200);
        });
    });

    // Smooth transition on main image
    if (mainImg) {
        mainImg.style.transition = 'opacity 0.3s ease, transform 0.4s ease';
    }

    // ========== ZOOM ON HOVER ==========
    const wrapper = document.getElementById('pdMainWrapper');
    if (wrapper && mainImg) {
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            mainImg.style.transformOrigin = `${x}% ${y}%`;
        });

        wrapper.addEventListener('mouseleave', () => {
            mainImg.style.transformOrigin = 'center center';
            mainImg.style.transform = 'scale(1)';
        });
    }

    // ========== QUANTITY SELECTOR ==========
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyValue = document.getElementById('qtyValue');

    if (qtyMinus && qtyPlus && qtyValue) {
        let qty = 1;
        qtyMinus.addEventListener('click', () => {
            if (qty > 1) {
                qty--;
                qtyValue.textContent = qty;
            }
        });
        qtyPlus.addEventListener('click', () => {
            if (qty < 10) {
                qty++;
                qtyValue.textContent = qty;
            }
        });
    }

    // ========== SHADE SELECTOR ==========
    const shades = document.querySelectorAll('.pd-shade');
    const shadeLabel = document.querySelector('.pd-shade-label strong');
    shades.forEach(shade => {
        shade.addEventListener('click', () => {
            shades.forEach(s => s.classList.remove('active'));
            shade.classList.add('active');
            if (shadeLabel) shadeLabel.textContent = shade.title;
        });
    });

    // ========== ADD TO CART ANIMATION ==========
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const original = addToCartBtn.textContent;
            addToCartBtn.textContent = '✓ Added to Cart';
            addToCartBtn.style.background = 'linear-gradient(135deg, var(--deep-rose), var(--rich-plum))';
            addToCartBtn.style.pointerEvents = 'none';
            setTimeout(() => {
                addToCartBtn.textContent = original;
                addToCartBtn.style.background = '';
                addToCartBtn.style.pointerEvents = '';
            }, 2000);
        });
    }
});
