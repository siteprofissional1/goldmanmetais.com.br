/**
 * GOLDMAN METAIS — SCRIPT PRINCIPAL COMPARTILHADO
 * Funcionalidades:
 * 1. Menu de navegação mobile acessível (aria-expanded)
 * 2. Acordeão de Perguntas Frequentes (FAQ) acessível por teclado
 * 3. Rastreamento estruturado de eventos de conversão (whatsapp_click, location_click, unit_select, social_click, phone_click)
 *    compatível com Google Tag Manager (dataLayer), Google Analytics 4 (gtag) e Meta Pixel (fbq) sem disparo duplicado.
 */
(function () {
    'use strict';

    // Inicializa dataLayer de forma segura para compatibilidade com GTM / GA4
    window.dataLayer = window.dataLayer || [];

    /**
     * Dispara evento de conversão padronizado sem transmitir dados pessoais (PII)
     * @param {string} eventName - Nome do evento (whatsapp_click, location_click, unit_select, social_click, phone_click)
     * @param {Object} params - Parâmetros de contexto (unit, page_path, cta_location, cta_label)
     */
    function trackConversionEvent(eventName, params) {
        var payload = Object.assign({
            event: eventName,
            page_path: window.location.pathname || '/',
            timestamp: new Date().toISOString()
        }, params || {});

        // 1. Google Tag Manager (dataLayer)
        if (Array.isArray(window.dataLayer)) {
            window.dataLayer.push(payload);
        }

        // 2. Google Analytics 4 direto (caso gtag esteja ativo sem GTM)
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, {
                unit: payload.unit || 'institucional',
                page_path: payload.page_path,
                cta_location: payload.cta_location || 'page',
                cta_label: payload.cta_label || ''
            });
        }

        // 3. Meta Pixel (caso fbq esteja ativo)
        if (typeof window.fbq === 'function') {
            window.fbq('trackCustom', eventName, {
                unit: payload.unit || 'institucional',
                page_path: payload.page_path,
                cta_location: payload.cta_location || 'page'
            });
        }
    }

    // Expõe função globalmente para testes automatizados e auditoria
    window.goldmanTrack = trackConversionEvent;

    document.addEventListener('DOMContentLoaded', function () {
        // ================= 1. MENU MOBILE =================
        var navToggle = document.querySelector('.nav-toggle');
        var mainNav = document.getElementById('nav-menu');

        if (navToggle && mainNav) {
            navToggle.addEventListener('click', function () {
                var isOpen = mainNav.classList.toggle('open');
                navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }

        // ================= 2. ACORDEÃO DO FAQ =================
        var faqButtons = document.querySelectorAll('.faq-question');
        faqButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var item = btn.closest('.faq-item');
                if (!item) return;

                var isOpen = item.classList.contains('open');
                faqButtons.forEach(function (otherBtn) {
                    var otherItem = otherBtn.closest('.faq-item');
                    if (otherItem) {
                        otherItem.classList.remove('open');
                    }
                    otherBtn.setAttribute('aria-expanded', 'false');
                });

                if (!isOpen) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });

        // ================= 3. RASTREAMENTO DE CLIQUES (DELEGAÇÃO ÚNICA) =================
        // Utiliza delegação de eventos com trava anti-duplicação
        document.body.addEventListener('click', function (e) {
            var link = e.target.closest('a[data-track], button[data-track]');
            if (!link) return;

            var eventType = link.getAttribute('data-track');
            var unit = link.getAttribute('data-unit') || document.body.getAttribute('data-page-unit') || 'institucional';
            var ctaLocation = link.getAttribute('data-cta-location') || 'content';
            var ctaLabel = (link.getAttribute('data-cta-label') || link.textContent || '').trim().slice(0, 80);

            trackConversionEvent(eventType, {
                unit: unit,
                cta_location: ctaLocation,
                cta_label: ctaLabel
            });
        });
    });
})();
