// =============================================
// 🛒 PANIER + NOTIFICATIONS - NK PHONE
// =============================================
// Module partagé, chargé sur toutes les pages "boutique".
// - Objet global `Cart`  : gestion du panier (localStorage, hors-ligne)
// - Fonction `showToast(message, type)` : notifications
// - Constante `SHOP_WHATSAPP` : numéro WhatsApp de la boutique
// =============================================

const NK_CART_KEY = 'nk_cart';

// 📞 Numéro WhatsApp de la boutique — format international SANS "+" ni espaces.
//    Mali (+223) 90 00 00 00  ->  '22390000000'
//    ⚠️ REMPLACE par ton vrai numéro avant la mise en ligne.
const SHOP_WHATSAPP = '22300000000';

// =============================================
// 🔔 NOTIFICATIONS (TOAST) — autonome, sans Bootstrap JS
//    Défini seulement si app.js ne l'a pas déjà fourni.
// =============================================

if (typeof window.showToast !== 'function') {
    window.showToast = function (message, type = 'success') {
        const couleurs = {
            success: '#198754',
            danger:  '#dc3545',
            warning: '#f0ad4e',
            info:    '#0d6efd'
        };
        const bg = couleurs[type] || couleurs.success;

        let container = document.getElementById('nkToastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'nkToastContainer';
            container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px;';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.style.cssText =
            'background:' + bg + ';color:#fff;padding:12px 18px;border-radius:10px;' +
            'box-shadow:0 8px 24px rgba(0,0,0,0.25);font-weight:500;font-size:0.9rem;' +
            'min-width:220px;max-width:320px;opacity:0;transform:translateX(30px);' +
            'transition:opacity .3s ease,transform .3s ease;';
        toast.textContent = message;
        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(0)';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(30px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };
}

// =============================================
// 🛒 OBJET PANIER
// =============================================

const Cart = {
    // Retourne le panier (tableau d'articles)
    items() {
        try {
            return JSON.parse(localStorage.getItem(NK_CART_KEY)) || [];
        } catch (e) {
            return [];
        }
    },

    // Sauvegarde + rafraîchit le badge
    _save(items) {
        localStorage.setItem(NK_CART_KEY, JSON.stringify(items));
        this.updateBadge();
    },

    // Ajoute un produit (ou incrémente si déjà présent)
    add(product, quantite = 1) {
        if (!product || !product.id) return;
        const items = this.items();
        const existing = items.find(i => i.id === product.id);
        if (existing) {
            existing.quantite += quantite;
        } else {
            items.push({
                id: product.id,
                nom: product.nom,
                prix: Number(product.prix) || 0,
                image: (product.images && product.images[0])
                    ? product.images[0]
                    : (product.image || ''),
                marque: product.marque || '',
                type: product.type || '',
                quantite: quantite
            });
        }
        this._save(items);
    },

    // Change la quantité (retire l'article si <= 0)
    updateQty(id, quantite) {
        let items = this.items();
        const it = items.find(i => i.id === id);
        if (!it) return;
        it.quantite = parseInt(quantite) || 0;
        if (it.quantite <= 0) {
            items = items.filter(i => i.id !== id);
        }
        this._save(items);
    },

    // Retire un article
    remove(id) {
        this._save(this.items().filter(i => i.id !== id));
    },

    // Vide le panier
    clear() {
        this._save([]);
    },

    // Nombre total d'articles (somme des quantités)
    count() {
        return this.items().reduce((n, i) => n + i.quantite, 0);
    },

    // Total (somme prix × quantité)
    total() {
        return this.items().reduce((t, i) => t + (i.prix * i.quantite), 0);
    },

    // Met à jour tous les badges .cart-count de la page (masqué si vide)
    updateBadge() {
        const n = this.count();
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = n;
            el.style.display = n > 0 ? 'inline-block' : 'none';
        });
    }
};

// Rafraîchit le badge dès que le DOM est prêt
document.addEventListener('DOMContentLoaded', () => Cart.updateBadge());
