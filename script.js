// ============================================
// CONFIGURACIÓN INICIAL
// ============================================

// Inicializar AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1000);
});

// ============================================
// DARK MODE TOGGLE
// ============================================
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Verificar preferencia guardada
if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('darkMode', 'enabled');
    } else {
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('darkMode', 'disabled');
    }
});

// ============================================
// NAVBAR
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// ANIMATED COUNTERS
// ============================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, duration / steps);
}

// Observe counters
const countersObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            countersObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(counter => {
    countersObserver.observe(counter);
});

// ============================================
// TABS FUNCTIONALITY
// ============================================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(`tab-${targetTab}`).classList.add('active');
    });
});

// ============================================
// REFERENCIAS DATABASE
// ============================================
const referencesData = [
    {
        id: 1,
        category: "Producto y Fabricante",
        url: "https://www.jscimedcentral.com/jounal-article-info/JSM-Neurosurgery-and-Spine/Evaluating-the-Safety-and-Efficacy-of-Semi-Synthetic-Dural-Substitutes-in-Cranial-Surgery:-A-Combined-Retrospective-and-Prospective-Study-11735",
        title: "Evaluating the Safety and Efficacy of Semi-Synthetic Dural Substitutes in Cranial Surgery - JSM Neurosurgery"
    },
    {
        id: 2,
        category: "Producto y Fabricante",
        url: "https://en.wikipedia.org/wiki/Integra_LifeSciences",
        title: "Integra LifeSciences - Wikipedia"
    },
    {
        id: 3,
        category: "Producto y Fabricante",
        url: "https://resources.phoenix-society.org/resource-marketplace/integra-lifesciences",
        title: "Integra LifeSciences - Phoenix Society"
    },
    {
        id: 4,
        category: "Estudios Clínicos",
        url: "https://www.anmm.org.mx/GMM/2018/n3/GMM_154_3_342-351.pdf",
        title: "Gaceta Médica de México - Injertos Durales"
    },
    {
        id: 5,
        category: "Distribución México",
        url: "https://comerciomexico.com/proveedores/instrumentacion-medica.html",
        title: "Instrumentación Médica - Comercio México"
    },
    {
        id: 6,
        category: "Distribución México",
        url: "https://www.linkedin.com/company/instrumentaci%C3%B3n-m%C3%A9dica",
        title: "Instrumentación Médica S.A. de C.V. - LinkedIn"
    },
    {
        id: 7,
        category: "Distribución México",
        url: "mailto:atencionaclientes@imedica.com.mx",
        title: "Contacto Instrumentación Médica"
    },
    {
        id: 8,
        category: "Distribución México",
        url: "https://www.guiadeproveedoresplm.com/distribuidores/instrumentacion-medica-s-a-de-c-v-sucursal-monterrey-172",
        title: "Instrumentación Médica - Sucursal Monterrey"
    },
    {
        id: 9,
        category: "Distribución México",
        url: "https://instrumedint.com/wp-content/uploads/2024/08/Catalogo-Neurocirugia.pdf",
        title: "Catálogo de Neurocirugía - Instrumed"
    },
    {
        id: 10,
        category: "Precios México",
        url: "https://www.quiminet.com/productos/duragen-7-5-x7-5-cm-77578516303/precios.htm",
        title: "DuraGen 7.5 x 7.5 cm - Precios QuimiNet"
    },
    {
        id: 11,
        category: "Precios México",
        url: "https://www.quiminet.com/productos/duragen-70210557243/precios.htm",
        title: "DuraGen - Precios QuimiNet"
    },
    {
        id: 12,
        category: "Precios Internacionales",
        url: "https://surgishop.com/product/dp1022-integra-lifesciences-duragen-plus-dural-regeneration-matrix-5cm-x-5cm/",
        title: "DuraGen Plus 5cm x 5cm - SurgiShop"
    },
    {
        id: 13,
        category: "Precios México",
        url: "https://articulo.mercadolibre.com.mx/MLM-2075717825-duragen-10-x-125-matriz-de-injerto-dural-_JM",
        title: "DuraGen 10 x 12.5 - Mercado Libre México"
    },
    {
        id: 14,
        category: "Datos Financieros",
        url: "https://www.globenewswire.com/news-release/2025/02/25/3031789/1063/en/Integra-LifeSciences-Reports-Fourth-Quarter-and-Full-Year-2024-Financial-Results-and-Provides-2025-Financial-Guidance.html",
        title: "Integra LifeSciences Financial Results 2024"
    },
    {
        id: 15,
        category: "Datos Financieros",
        url: "https://investor.integralife.com/news-releases/news-release-details/integra-lifesciences-reports-fourth-quarter-and-full-year-2024",
        title: "Integra LifeSciences Investor Relations 2024"
    },
    {
        id: 16,
        category: "Especificaciones Producto",
        url: "https://www.medicalexpo.com/prod/integra-lifesciences/product-68881-852896.html",
        title: "DuraGen Matrix - MedicalExpo"
    },
    {
        id: 17,
        category: "Especificaciones Producto",
        url: "https://pdf.medicalexpo.com/pdf/integra-lifesciences/duragen-matrix/68881-178469.html",
        title: "DuraGen Matrix Product Brochure"
    },
    {
        id: 18,
        category: "Regulación COFEPRIS",
        url: "https://salud.ance-connect.org/registro-de-dispositivos-medicos-ante-cofepris/",
        title: "Registro de Dispositivos Médicos - COFEPRIS"
    },
    {
        id: 19,
        category: "Epidemiología",
        url: "https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2448-60942022000100206",
        title: "Epidemiología de Tumores del SNC en México - SciELO"
    },
    {
        id: 20,
        category: "Epidemiología",
        url: "https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0016-38132004000200006",
        title: "Tumores Cerebrales en México - SciELO"
    },
    {
        id: 21,
        category: "Epidemiología",
        url: "https://www.researchgate.net/publication/370418573_Epidemiologia_y_desenlace_en_traumatismo_craneoencefalico",
        title: "Epidemiología del Traumatismo Craneoencefálico - ResearchGate"
    },
    {
        id: 22,
        category: "Epidemiología",
        url: "http://www.revmie.sld.cu/index.php/mie/article/view/540/html_166",
        title: "TCE: Epidemiología y Manejo"
    },
    {
        id: 23,
        category: "Sector Público",
        url: "https://www.gob.mx/imss/articulos/fortalece-imss-el-2o-nivel-con-equipo-para-neurocirugia-traumatologia-y-ortopedia-segunda-parte?idiom=es",
        title: "IMSS Fortalece 2° Nivel - Neurocirugía"
    },
    {
        id: 24,
        category: "Hospitales",
        url: "http://www.innn.salud.gob.mx/interna/medica/serviciosmedicos.html",
        title: "Servicios Médicos - INNN"
    },
    {
        id: 25,
        category: "Hospitales",
        url: "https://centroaura.mx/neurologo/instituto-nacional",
        title: "Instituto Nacional de Neurología"
    },
    {
        id: 26,
        category: "Hospitales",
        url: "https://neurocampus.cuaed.unam.mx/neurocirugia.php",
        title: "Neurocirugía - UNAM Neurocampus"
    },
    {
        id: 27,
        category: "Hospitales",
        url: "https://www.gob.mx/imss/articulos/conoce-el-servicio-de-neurocirugia-pediatrica-del-cmn-siglo-xxi",
        title: "Neurocirugía Pediátrica CMN Siglo XXI"
    },
    {
        id: 28,
        category: "Hospitales",
        url: "https://enfermera.io/hospitales-y-clinicas-ciudad-de-mexico/",
        title: "Hospitales y Clínicas en CDMX"
    },
    {
        id: 29,
        category: "Estudios Clínicos",
        url: "https://www.medigraphic.com/pdfs/arcneu/ane-2007/ane074h.pdf",
        title: "Cirugía de Base de Cráneo en México"
    },
    {
        id: 30,
        category: "Hospitales",
        url: "https://en.wikipedia.org/wiki/Instituto_Nacional_de_Neurolog%C3%ADa_y_Neurocirug%C3%ADa",
        title: "Instituto Nacional de Neurología y Neurocirugía - Wikipedia"
    },
    {
        id: 31,
        category: "Sector Público",
        url: "https://www.gob.mx/salud/prensa/094-cada-ano-mas-de-94-mil-personas-reciben-atencion-medica-de-especialidad-en-el-instituto-nacional-de-neurologia-y-neurocirugia",
        title: "INNN Atiende +94 mil Personas Anuales"
    },
    {
        id: 32,
        category: "Hospitales",
        url: "https://www.saludiario.com/cuales-son-los-10-mejores-hospitales-que-hay-en-mexico-en-2025-segun-chatgpt/",
        title: "Mejores Hospitales en México 2025"
    },
    {
        id: 33,
        category: "Hospitales",
        url: "https://dgces.salud.gob.mx/becarios/sedesSubsedes.php",
        title: "Sedes y Subsedes - Salud"
    },
    {
        id: 34,
        category: "Hospitales",
        url: "https://www.salud.cdmx.gob.mx/boletines/19abr2022-hospital-pediatrico-de-legaria-unico-en-sedesa-especializado-en-neurologia-y-neurocirugia",
        title: "Hospital Pediátrico de Legaria - SEDESA"
    },
    {
        id: 35,
        category: "Neurocirujanos",
        url: "https://www.topdoctors.mx/neurocirugia/",
        title: "Neurocirugía - Top Doctors México"
    },
    {
        id: 36,
        category: "Hospitales Privados",
        url: "https://medicasurmexico.com/centro-integral-de-neurologia-neurocirugia-y-radiocirugia-gamma-knife.html",
        title: "Centro de Neurología - Médica Sur"
    },
    {
        id: 37,
        category: "Hospitales Privados",
        url: "https://medicasur.com.mx/elmejorhospital",
        title: "Médica Sur - El Mejor Hospital"
    },
    {
        id: 38,
        category: "Hospitales Privados",
        url: "https://www.saludiario.com/mejores-hospitales-privados-de-mexico-2024/",
        title: "Mejores Hospitales Privados de México 2024"
    },
    {
        id: 39,
        category: "Neurocirujanos",
        url: "https://www.topdoctors.mx/ciudad-de-mexico/neurocirugia/",
        title: "Neurocirujanos en CDMX - Top Doctors"
    },
    {
        id: 40,
        category: "Neurocirujanos",
        url: "https://www.doctoralia.com.mx/neurocirujano/ciudad-de-mexico",
        title: "Neurocirujanos en CDMX - Doctoralia"
    },
    {
        id: 41,
        category: "Hospitales Privados",
        url: "https://hospitalangeles.com/espaciomedicos/residencias",
        title: "Residencias - Hospital Ángeles"
    },
    {
        id: 42,
        category: "Hospitales Privados",
        url: "https://cdn-3.expansion.mx/infographic/2024/11/19-15/12/14-00000193-2832-da9d-a9bb-7e377e4c0002-default/index.html",
        title: "Infografía Hospitales - Expansión"
    },
    {
        id: 43,
        category: "Neurocirujanos",
        url: "https://www.milenio.com/estados/50-neurocirujanos-para-17-millones-de-mexiquenses",
        title: "50 Neurocirujanos para 17 Millones de Mexiquenses"
    },
    {
        id: 44,
        category: "Asociaciones Médicas",
        url: "https://www.smcn.org.mx/en",
        title: "Sociedad Mexicana de Cirugía Neurológica"
    },
    {
        id: 45,
        category: "Asociaciones Médicas",
        url: "mailto:contacto@smcn.org.mx",
        title: "Contacto SMCN"
    },
    {
        id: 46,
        category: "Asociaciones Médicas",
        url: "https://congresocmcn.com.mx/",
        title: "Congreso CMCN"
    },
    {
        id: 47,
        category: "Asociaciones Médicas",
        url: "https://cmcn.org.mx/14928eozsm91956me567301",
        title: "CMCN - Colegio Mexicano de Cirugía Neurológica"
    },
    {
        id: 48,
        category: "Asociaciones Médicas",
        url: "https://www.cmcn.org.mx/",
        title: "CMCN Oficial"
    },
    {
        id: 49,
        category: "Asociaciones Médicas",
        url: "http://www.cmcn.org.mx/",
        title: "CMCN Website"
    },
    {
        id: 50,
        category: "Noticias Médicas",
        url: "https://espanol.medscape.com/verarticulo/5913640",
        title: "Artículo Neurocirugía - Medscape"
    },
    {
        id: 51,
        category: "Análisis de Mercado",
        url: "https://www.openpr.com/news/4263904/dural-substitute-market-projections-2025-2032-key-trends",
        title: "Proyecciones Mercado Sustitutos Durales 2025-2032"
    },
    {
        id: 52,
        category: "Competencia",
        url: "https://www.bbraun.es/es/productos-y-soluciones/terapias/neurocirugia.html",
        title: "B. Braun - Productos Neurocirugía"
    },
    {
        id: 53,
        category: "Productos Alternativos",
        url: "http://neurocirugiacontemporanea.com/doku.php?id=sustituto_dural",
        title: "Sustituto Dural - Neurocirugía Contemporánea"
    },
    {
        id: 54,
        category: "Distribución",
        url: "https://www.integra-biosciences.com/united-states/en/where-buy",
        title: "Where to Buy Integra Products"
    },
    {
        id: 55,
        category: "Competencia",
        url: "https://mx.linkedin.com/company/bbraun-group",
        title: "B. Braun México - LinkedIn"
    },
    {
        id: 56,
        category: "Competencia",
        url: "https://www.physiciansofficeresource.com/gudid/gudid-medtronic~ps~medical,~inc./gudid-dura-62105-substitute-durepair-3x3in-nce-00643169063860/",
        title: "Medtronic DuraRepair 3x3in"
    },
    {
        id: 57,
        category: "Competencia",
        url: "https://www.physiciansofficeresource.com/diagnostics/gudid-medtronic~ps~medical,~inc./gudid-dura-62110-substitute-durepair-4x5in-nce-00643169063884/",
        title: "Medtronic DuraRepair 4x5in"
    },
    {
        id: 58,
        category: "Competencia",
        url: "https://www.strykercareersblog.com/post/7-reasons-to-love-stryker-in-mexico",
        title: "Stryker en México"
    },
    {
        id: 59,
        category: "Competencia",
        url: "https://careers.stryker.com/",
        title: "Stryker Careers"
    },
    {
        id: 60,
        category: "Competencia",
        url: "https://mx.linkedin.com/company/stryker",
        title: "Stryker México - LinkedIn"
    },
    {
        id: 61,
        category: "Estudios Clínicos",
        url: "https://pubmed.ncbi.nlm.nih.gov/17564175/",
        title: "Clinical Experience with DuraGen - PubMed"
    },
    {
        id: 62,
        category: "Estudios Clínicos",
        url: "https://clinmedjournals.org/articles/ncr/neurosurgery-cases-and-reviews-ncr-2-018.php",
        title: "Dural Substitutes in Neurosurgery"
    },
    {
        id: 63,
        category: "Análisis de Mercado",
        url: "https://www.verifiedmarketreports.com/product/dural-substitute-market/",
        title: "Dural Substitute Market Report"
    },
    {
        id: 64,
        category: "Análisis de Mercado",
        url: "https://www.grandviewresearch.com/industry-analysis/dura-substitutes-market-report",
        title: "Dura Substitutes Market Analysis - Grand View Research"
    },
    {
        id: 65,
        category: "Compras Públicas",
        url: "https://www.sumedico.com/opinion/2024/12/30/compra-consolidada-bienal-2025-2026-de-medicamentos-dispositivos-medicos-53057.html",
        title: "Compra Consolidada Bienal 2025-2026"
    },
    {
        id: 66,
        category: "Compras Públicas",
        url: "https://codigof.mx/inicio-proceso-de-licitacion-para-la-compra-consolidada-de-medicamentos-e-insumos-medicos-2025-2026/",
        title: "Licitación Compra Consolidada 2025-2026"
    },
    {
        id: 67,
        category: "Compras Públicas",
        url: "https://www.dof.gob.mx/nota_detalle.php?codigo=5741965&fecha=29/10/2024",
        title: "DOF - Compra Consolidada Federal"
    },
    {
        id: 68,
        category: "Presupuesto",
        url: "https://www.infobae.com/mexico/2025/11/08/paquete-economico-2026-presupuesto-para-hospitales-en-mexico-se-mantiene-por-debajo-del-estandar-internacional/",
        title: "Presupuesto para Hospitales en México 2026"
    },
    {
        id: 69,
        category: "Compras Públicas",
        url: "https://www.proyectosmexico.gob.mx/en/compranet-has-been-transformed-into-compras-mx/",
        title: "CompraNet Transformed into ComprasMX"
    },
    {
        id: 70,
        category: "Regulación COFEPRIS",
        url: "https://www.gob.mx/cofepris/es/articulos/cofepris-actualiza-alta-directiva-para-establecimientos-donde-se-practican-procedimientos-quirurgicos-esteticos?idiom=es",
        title: "COFEPRIS - Establecimientos Quirúrgicos"
    },
    {
        id: 71,
        category: "Datos Financieros",
        url: "https://www.sec.gov/Archives/edgar/data/917520/000091752018000012/iart-20171231x10k.htm",
        title: "Integra LifeSciences SEC Form 10-K"
    },
    {
        id: 72,
        category: "Regulación FDA",
        url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-document-dura-substitute-devices-guidance-industry",
        title: "FDA Guidance for Dura Substitute Devices"
    },
    {
        id: 73,
        category: "Regulación COFEPRIS",
        url: "https://globalregulatorypartners.com/countries/mexico-cofepris/",
        title: "Mexico COFEPRIS Regulatory Overview"
    }
];

// ============================================
// RENDER REFERENCES
// ============================================
function renderReferences(refs = referencesData) {
    const container = document.getElementById('references-container');
    
    // Agrupar referencias por categoría
    const grouped = refs.reduce((acc, ref) => {
        if (!acc[ref.category]) {
            acc[ref.category] = [];
        }
        acc[ref.category].push(ref);
        return acc;
    }, {});
    
    // Renderizar HTML
    container.innerHTML = '';
    
    Object.keys(grouped).forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'reference-category';
        
        const categoryHeader = `
            <button class="category-toggle active">
                <i class="fas fa-chevron-down"></i>
                <span>${category}</span>
                <span class="category-count">(${grouped[category].length})</span>
            </button>
        `;
        
        const referencesList = grouped[category].map(ref => `
            <div class="reference-item" id="ref-${ref.id}" data-ref="${ref.id}">
                <span class="ref-number">[${ref.id}]</span>
                <a href="${ref.url}" target="_blank" rel="noopener noreferrer">
                    <i class="fas fa-external-link-alt"></i>
                    ${ref.title}
                </a>
                <button class="back-to-text" data-ref="${ref.id}">
                    <i class="fas fa-arrow-up"></i> Volver al texto
                </button>
            </div>
        `).join('');
        
        categoryDiv.innerHTML = categoryHeader + `
            <div class="references-list active">
                ${referencesList}
            </div>
        `;
        
        container.appendChild(categoryDiv);
    });
    
    // Add category toggle functionality
    document.querySelectorAll('.category-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const list = toggle.nextElementSibling;
            toggle.classList.toggle('active');
            list.classList.toggle('active');
        });
    });
    
    // Add back-to-text functionality
    document.querySelectorAll('.back-to-text').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const refId = btn.getAttribute('data-ref');
            const refLinks = document.querySelectorAll(`.ref-link[data-ref*="${refId}"]`);
            if (refLinks.length > 0) {
                refLinks[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
                refLinks[0].style.background = 'rgba(14, 165, 233, 0.2)';
                setTimeout(() => {
                    refLinks[0].style.background = '';
                }, 2000);
            }
        });
    });
}

// ============================================
// SEARCH REFERENCES
// ============================================
const searchInput = document.getElementById('ref-search');
const searchResults = document.getElementById('search-results-count');

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (query === '') {
        renderReferences();
        searchResults.textContent = '';
        return;
    }
    
    const filtered = referencesData.filter(ref => 
        ref.title.toLowerCase().includes(query) ||
        ref.category.toLowerCase().includes(query) ||
        ref.url.toLowerCase().includes(query) ||
        ref.id.toString().includes(query)
    );
    
    renderReferences(filtered);
    searchResults.textContent = `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`;
});

// ============================================
// REFERENCE LINKS IN TEXT
// ============================================
document.querySelectorAll('.ref-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const refIds = link.getAttribute('data-ref').split(',');
        const firstRef = refIds[0].trim();
        const refElement = document.getElementById(`ref-${firstRef}`);
        
        if (refElement) {
            refElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            refElement.classList.add('highlight');
            setTimeout(() => {
                refElement.classList.remove('highlight');
            }, 3000);
        }
    });
});

// ============================================
// CHARTS
// ============================================

// Market Share Chart
const marketShareCtx = document.getElementById('marketShareChart');
if (marketShareCtx) {
    new Chart(marketShareCtx, {
        type: 'doughnut',
        data: {
            labels: ['Integra (DuraGen)', 'Medtronic', 'Stryker', 'B. Braun', 'Otros'],
            datasets: [{
                data: [42.5, 17.5, 12.5, 10, 17.5],
                backgroundColor: [
                    '#2C5F8D',
                    '#0EA5E9',
                    '#10B981',
                    '#F59E0B',
                    '#64748B'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff',
                        padding: 15,
                        font: { size: 12 }
                    }
                },
                title: {
                    display: true,
                    text: 'Cuota de Mercado Global',
                    color: '#fff',
                    font: { size: 16, weight: 'bold' }
                }
            }
        }
    });
}

// Procedures Chart
const proceduresCtx = document.getElementById('proceduresChart');
if (proceduresCtx) {
    new Chart(proceduresCtx, {
        type: 'bar',
        data: {
            labels: ['Tumores', 'Craniectomías', 'TCE', 'Base Cráneo', 'Otras'],
            datasets: [{
                label: 'Casos Anuales',
                data: [3750, 2000, 1600, 1000, 2900],
                backgroundColor: '#10B981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: { color: '#fff' }
                },
                title: {
                    display: true,
                    text: 'Distribución de Procedimientos por Indicación',
                    color: '#fff',
                    font: { size: 16, weight: 'bold' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        }
    });
}

// Sector Chart
const sectorCtx = document.getElementById('sectorChart');
if (sectorCtx) {
    new Chart(sectorCtx, {
        type: 'pie',
        data: {
            labels: ['IMSS', 'Sector Privado', 'Secretaría Salud', 'ISSSTE'],
            datasets: [{
                data: [42.5, 32.5, 16.5, 11],
                backgroundColor: ['#2C5F8D', '#10B981', '#0EA5E9', '#F59E0B']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff',
                        padding: 15
                    }
                },
                title: {
                    display: true,
                    text: 'Distribución Sectorial del Mercado',
                    color: '#fff',
                    font: { size: 16, weight: 'bold' }
                }
            }
        }
    });
}

// Competitors Chart
const competitorsCtx = document.getElementById('competitorsChart');
if (competitorsCtx) {
    new Chart(competitorsCtx, {
        type: 'horizontalBar',
        data: {
            labels: ['Integra', 'Medtronic', 'B. Braun', 'Stryker'],
            datasets: [{
                label: '% Cuota de Mercado',
                data: [42.5, 17.5, 10, 12.5],
                backgroundColor: ['#FFD700', '#2C5F8D', '#0EA5E9', '#10B981']
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Comparativa de Competidores',
                    color: '#fff',
                    font: { size: 16, weight: 'bold' }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 50,
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                y: {
                    ticks: { color: '#fff' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        }
    });
}

// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderReferences();
});

