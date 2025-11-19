// --- ESTADO GLOBAL Y DATOS ---
const LEAD_SCORE_TEMPLATE = { alias: "", displayName: "", sector: "", painPoints: [], scores: { ls_sector: 0, ls_dolor: 0, ls_alias: 0, ls_demo: 0 }, validatedInterests: { security: false, efficiency: false, nlp: false, vision: false, data: false }, impactGameResults: {} };
let currentLeadScore = { ...LEAD_SCORE_TEMPLATE };
const GAME_SCORE_TEMPLATE = { game1: 0, game2: 0, game3: 0, game4: 0, game5: 0, game6: 0, game7: 0, total: 0 };
let currentGameScore = { ...GAME_SCORE_TEMPLATE };
let currentDifficulty = 'medium';
let selectedPainPoints = [];
// Datos iniciales del ranking (se cargarán desde localStorage si existen)
// game1, game2, game3 son N/A para todos (selectores o no aplicables)
let rankingData = [
    { alias: "IA_Master", difficulty: "hard", game1: null, game2: null, game3: null, game4: 1500, game5: null, game6: 2000, game7: 2500, total: 9000 },
    { alias: "MLExpert", difficulty: "hard", game1: null, game2: null, game3: null, game4: 1400, game5: null, game6: 1800, game7: 2000, total: 7500 },
    { alias: "CamiDev", difficulty: "medium", game1: null, game2: null, game3: null, game4: 1200, game5: 1000, game6: 1500, game7: 1700, total: 6000 },
    { alias: "TechLead", difficulty: "medium", game1: null, game2: null, game3: null, game4: 1000, game5: 800, game6: 1200, game7: 1400, total: 5200 },
    { alias: "DataPro", difficulty: "easy", game1: null, game2: null, game3: null, game4: 4500, game5: null, game6: null, game7: null, total: 4500 },
    { alias: "AINewbie", difficulty: "easy", game1: null, game2: null, game3: null, game4: 3200, game5: null, game6: null, game7: null, total: 3200 },
    { alias: "521", difficulty: "easy", game1: null, game2: null, game3: null, game4: -300, game5: null, game6: null, game7: null, total: -300 }
];

// Variable para el filtro de dificultad en el ranking
let rankingFilterDifficulty = null; // null = mostrar la dificultad del jugador actual

// Cargar ranking desde localStorage
function loadRankingData() {
    const saved = localStorage.getItem('cchia_ranking_v3'); // Nueva versión para forzar datos limpios
    if (saved) {
        rankingData = JSON.parse(saved);
    } else {
        // Limpiar datos antiguos y guardar los nuevos
        localStorage.removeItem('cchia_ranking');
        localStorage.removeItem('cchia_ranking_v2');
        saveRankingData();
    }
}

// Guardar ranking en localStorage
function saveRankingData() {
    localStorage.setItem('cchia_ranking_v3', JSON.stringify(rankingData));
}

// Función para resetear el ranking a los datos por defecto (útil para testing)
function resetRankingData() {
    rankingData = [
        { alias: "IA_Master", difficulty: "hard", game1: null, game2: null, game3: null, game4: 1500, game5: null, game6: 2000, game7: 2500, total: 9000 },
        { alias: "MLExpert", difficulty: "hard", game1: null, game2: null, game3: null, game4: 1400, game5: null, game6: 1800, game7: 2000, total: 7500 },
        { alias: "CamiDev", difficulty: "medium", game1: null, game2: null, game3: null, game4: 1200, game5: 1000, game6: 1500, game7: 1700, total: 6000 },
        { alias: "TechLead", difficulty: "medium", game1: null, game2: null, game3: null, game4: 1000, game5: 800, game6: 1200, game7: 1400, total: 5200 },
        { alias: "DataPro", difficulty: "easy", game1: null, game2: null, game3: null, game4: 4500, game5: null, game6: null, game7: null, total: 4500 },
        { alias: "AINewbie", difficulty: "easy", game1: null, game2: null, game3: null, game4: 3200, game5: null, game6: null, game7: null, total: 3200 },
        { alias: "521", difficulty: "easy", game1: null, game2: null, game3: null, game4: -300, game5: null, game6: null, game7: null, total: -300 }
    ];
    localStorage.removeItem('cchia_ranking');
    localStorage.removeItem('cchia_ranking_v2');
    localStorage.removeItem('cchia_ranking_v3');
    saveRankingData();
}

// --- CONFIGURACIÓN Y DATOS DE JUEGOS ---
const DIFFICULTY_SETTINGS = {
    easy: { game3_items: 2, game5_duration: 30000, game5_tickets: 5, game6_duration: 7000, game7_duration: 10000 },
    medium: { game3_items: 3, game5_duration: 20000, game5_tickets: 5, game6_duration: 5000, game7_duration: 8000 },
    hard: { game3_items: 4, game5_duration: 15000, game5_tickets: 7, game6_duration: 3500, game7_duration: 6000 }
};
const GAME_FLOW = {
    easy: ['screen-2', 'screen-3', 'screen-5', 'screen-9'],
    medium: ['screen-2', 'screen-3', 'screen-4', 'screen-5', 'screen-6', 'screen-7', 'screen-8', 'screen-9'],
    hard: ['screen-2', 'screen-4', 'screen-6', 'screen-7', 'screen-8', 'screen-9']
};
// Casos de uso para el Juego 3 (Priorizador de Impacto)
const IMPACT_GAME_DATA = [
    { id: 'uc1', text: 'Chatbot de atención al cliente', correctQuadrant: 'q1', impact: 'alto', effort: 'bajo' },
    { id: 'uc2', text: 'Automatizar reportes mensuales', correctQuadrant: 'q1', impact: 'alto', effort: 'bajo' },
    { id: 'uc3', text: 'Clasificar emails automáticamente', correctQuadrant: 'q1', impact: 'alto', effort: 'bajo' },
    { id: 'uc4', text: 'Sistema de recomendaciones personalizado', correctQuadrant: 'q2', impact: 'alto', effort: 'alto' },
    { id: 'uc5', text: 'Predicción de demanda con ML', correctQuadrant: 'q2', impact: 'alto', effort: 'alto' },
    { id: 'uc6', text: 'Detección de fraude en tiempo real', correctQuadrant: 'q2', impact: 'alto', effort: 'alto' },
    { id: 'uc7', text: 'Transcribir reuniones', correctQuadrant: 'q3', impact: 'bajo', effort: 'bajo' },
    { id: 'uc8', text: 'Generar imágenes para redes sociales', correctQuadrant: 'q3', impact: 'bajo', effort: 'bajo' },
    { id: 'uc9', text: 'Análisis de sentimiento básico', correctQuadrant: 'q3', impact: 'bajo', effort: 'bajo' },
    { id: 'uc10', text: 'Crear modelo de lenguaje propio', correctQuadrant: 'q4', impact: 'bajo', effort: 'alto' },
    { id: 'uc11', text: 'Reemplazar todo el ERP con IA', correctQuadrant: 'q4', impact: 'bajo', effort: 'alto' },
    { id: 'uc12', text: 'Automatizar procesos sin datos históricos', correctQuadrant: 'q4', impact: 'bajo', effort: 'alto' }
];

const GENAI_GAME_DATA = {
    tasks: [{ id: 'task1', text: 'Resumir texto largo', correctModel: 'modelA', explanation: 'Los LLMs son excelentes para procesar texto.' }, { id: 'task2', text: 'Crear imagen de un perro', correctModel: 'modelB', explanation: 'Los Modelos de Difusión generan imágenes.' }, { id: 'task3', text: 'Analizar datos de ventas', correctModel: 'modelC', explanation: 'Los Modelos Analíticos extraen insights de datos.' }],
    models: [{ id: 'modelA', text: 'Modelo de Lenguaje (LLM)' }, { id: 'modelB', text: 'Modelo de Difusión (Imágenes)' }, { id: 'modelC', text: 'Modelo Analítico (Datos)' }]
};

// Datos para el Juego 5 (NLP - Clasificador de Tickets)
const NLP_GAME_DATA = [
    { id: 't1', text: 'Llevo 3 días esperando mi pedido y nadie me da respuesta. ¡Es inaceptable! Quiero una solución inmediata.', category: 'Reclamo', explanation: 'El cliente expresa frustración y exige una solución urgente.' },
    { id: 't2', text: 'Hola, quisiera saber el precio del plan empresarial para 50 usuarios y si tienen descuento anual.', category: 'Cotización', explanation: 'El cliente solicita información de precios y condiciones comerciales.' },
    { id: 't3', text: 'No puedo acceder a mi cuenta, me dice que la contraseña es incorrecta pero estoy seguro que es la correcta.', category: 'Soporte Técnico', explanation: 'El cliente tiene un problema técnico de acceso que requiere asistencia.' },
    { id: 't4', text: 'El producto llegó dañado y con la caja abierta. Exijo el reembolso completo de mi dinero.', category: 'Reclamo', explanation: 'El cliente reporta un problema grave y demanda compensación.' },
    { id: 't5', text: '¿Podrían enviarme una cotización para implementar su sistema en 3 sucursales?', category: 'Cotización', explanation: 'Es una solicitud directa de cotización para un proyecto.' },
    { id: 't6', text: 'La aplicación se cierra sola cada vez que intento subir un archivo PDF.', category: 'Soporte Técnico', explanation: 'Es un bug técnico que necesita ser investigado por el equipo de soporte.' },
    { id: 't7', text: 'Me cobraron dos veces el mismo mes y nadie responde mis correos. Esto es un robo.', category: 'Reclamo', explanation: 'El cliente denuncia un error de facturación con tono muy molesto.' },
    { id: 't8', text: '¿Tienen algún plan especial para startups o empresas nuevas?', category: 'Cotización', explanation: 'El cliente busca opciones comerciales adaptadas a su situación.' },
    { id: 't9', text: 'El reporte de ventas no muestra los datos del último trimestre, solo aparece en blanco.', category: 'Soporte Técnico', explanation: 'Es un problema funcional del sistema que requiere diagnóstico técnico.' },
    { id: 't10', text: '¡Pésimo servicio! Llevo una semana con el problema y cada vez me pasan con alguien diferente.', category: 'Reclamo', explanation: 'El cliente expresa alta insatisfacción con el proceso de atención.' }
];

// Datos para el Juego 6 (Anomaly Detector)
const ANOMALY_GAME_DATA = [
    { id: 'a1', normal: '🔵', anomaly: '🔴', explanation: 'El círculo rojo se destaca entre los azules por su color diferente.' },
    { id: 'a2', normal: '⭐', anomaly: '✨', explanation: 'La estrella brillante tiene un diseño ligeramente diferente a las estrellas normales.' },
    { id: 'a3', normal: '🟩', anomaly: '🟨', explanation: 'El cuadrado amarillo rompe el patrón de cuadrados verdes.' },
    { id: 'a4', normal: '🔺', anomaly: '🔻', explanation: 'El triángulo invertido apunta en dirección opuesta a los demás.' },
    { id: 'a5', normal: '🌙', anomaly: '☀️', explanation: 'El sol es claramente diferente entre las lunas.' },
    { id: 'a6', normal: '🍎', anomaly: '🍏', explanation: 'La manzana verde difiere de las manzanas rojas.' },
    { id: 'a7', normal: '🐱', anomaly: '🐶', explanation: 'El perro es la anomalía entre los gatos.' },
    { id: 'a8', normal: '📦', anomaly: '📨', explanation: 'El sobre de carta se distingue de las cajas.' },
    { id: 'a9', normal: '🔔', anomaly: '🔕', explanation: 'La campana silenciada tiene una marca de silencio.' },
    { id: 'a10', normal: '💎', anomaly: '💠', explanation: 'El rombo con punto difiere de los diamantes.' }
];

// Datos para el Juego 7 (Data Classifier)
// Cada ronda tiene datos buenos y datos basura
const DATA_CLASSIFIER_GAME_DATA = [
    {
        id: 'r1',
        theme: 'Emails de clientes',
        goodData: ['cliente@empresa.com', 'ventas@corp.cl', 'soporte@tienda.com', 'info@negocio.pe', 'admin@oficina.mx', 'rrhh@compania.ar'],
        badData: ['asdf@@@.com', 'email sin arroba', 'NULL'],
        explanation: 'Los emails válidos tienen formato correcto. Los datos basura incluyen formatos inválidos y valores nulos.'
    },
    {
        id: 'r2',
        theme: 'Números de teléfono',
        goodData: ['+56912345678', '+51987654321', '+5491156789012', '+52551234567', '+57315789456', '+5411987654'],
        badData: ['123', 'TELÉFONO', '#N/A'],
        explanation: 'Los teléfonos válidos tienen código de país y suficientes dígitos. Los datos basura son muy cortos o texto inválido.'
    },
    {
        id: 'r3',
        theme: 'Fechas de transacción',
        goodData: ['2024-01-15', '2023-12-30', '2024-03-22', '2023-08-10', '2024-06-01', '2023-11-28'],
        badData: ['31/02/2024', '00-00-0000', 'FECHA'],
        explanation: 'Las fechas válidas tienen formato ISO. Los datos basura incluyen fechas imposibles o texto sin sentido.'
    },
    {
        id: 'r4',
        theme: 'Montos de venta',
        goodData: ['$1,250.00', '$890.50', '$15,999.99', '$425.00', '$8,750.25', '$3,200.00'],
        badData: ['$-500', 'MONTO', 'NaN'],
        explanation: 'Los montos válidos son positivos y formateados. Los datos basura incluyen valores negativos, texto o errores numéricos.'
    },
    {
        id: 'r5',
        theme: 'Códigos de producto',
        goodData: ['SKU-12345', 'PROD-00789', 'ITEM-45678', 'REF-90123', 'COD-67890', 'ART-34567'],
        badData: ['???', '', 'UNDEFINED'],
        explanation: 'Los códigos válidos siguen un patrón consistente. Los datos basura son valores vacíos, símbolos o errores del sistema.'
    }
];

// --- LÓGICA DE NAVEGACIÓN Y ESTADO ---
let currentScreen = 'screen-0';
let idleSwitcherInterval;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.add('hidden'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.remove('hidden');
        currentScreen = screenId;
    }
    if (screenId === 'screen-0') startIdleSwitcher();
    else stopIdleSwitcher();
}

const SCREEN_SETUP_MAP = { 'screen-4': setupImpactGame, 'screen-5': setupGenAIGame, 'screen-6': setupNLPGame, 'screen-7': setupAnomalyGame, 'screen-8': setupDataGame, 'screen-9': showRoadmapScreen };

function continueToNextScreen() {
    const currentFlow = GAME_FLOW[currentDifficulty];
    const currentIndex = currentFlow.indexOf(currentScreen);
    if (currentIndex !== -1 && currentIndex < currentFlow.length - 1) {
        const nextScreenId = currentFlow[currentIndex + 1];
        const setupFunction = SCREEN_SETUP_MAP[nextScreenId];
        if (setupFunction) setupFunction();
        showScreen(nextScreenId);
    } else {
        showRoadmapScreen();
    }
}

function goBack() {
    const currentFlow = GAME_FLOW[currentDifficulty];
    const currentIndex = currentFlow.indexOf(currentScreen);
    if (currentIndex > 0) showScreen(currentFlow[currentIndex - 1]);
    else showScreen('screen-difficulty');
}

function goHome() {
    // Resetear estado de datos
    currentLeadScore = { ...LEAD_SCORE_TEMPLATE };
    currentGameScore = { ...GAME_SCORE_TEMPLATE };
    selectedPainPoints = [];
    currentDifficulty = 'medium';

    // Resetear input de alias
    document.getElementById('alias-input').value = '';

    // Resetear selección visual de pain points (Juego 2)
    document.querySelectorAll('#pain-point-grid .game-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.getElementById('pain-point-counter').textContent = 'Selecciona tus 3 principales desafíos: (0/3)';
    document.getElementById('confirm-pain-btn').classList.add('hidden');

    // Resetear selección visual de sectores (Juego 1)
    document.querySelectorAll('#sector-grid .game-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Limpiar outputs de Gemini
    const ideaOutput = document.getElementById('gemini-idea-output');
    if (ideaOutput) ideaOutput.classList.add('hidden');

    const emailOutput = document.getElementById('gemini-email-output');
    if (emailOutput) emailOutput.classList.add('hidden');

    const ttsOutput = document.getElementById('gemini-tts-output');
    if (ttsOutput) {
        ttsOutput.classList.add('hidden');
        // Limpiar elementos creados dinámicamente
        const textDisplay = ttsOutput.querySelector('.gemini-output-box');
        if (textDisplay) textDisplay.remove();
        const playBtn = ttsOutput.querySelector('.tts-play-btn');
        if (playBtn) playBtn.remove();
    }

    // Detener cualquier síntesis de voz en curso
    if (window.speechSynthesis) {
        speechSynthesis.cancel();
    }

    showScreen('screen-0');
}

function updateTotalGameScore() {
    // Sumar solo los juegos, no incluir el total anterior
    currentGameScore.total =
        currentGameScore.game1 +
        currentGameScore.game2 +
        currentGameScore.game3 +
        currentGameScore.game4 +
        currentGameScore.game5 +
        currentGameScore.game6 +
        currentGameScore.game7;
}
function shuffleArray(array) { for (let i = array.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [array[i], array[j]] = [array[j], array[i]]; } return array; }

// Convertir Markdown básico a HTML
function markdownToHTML(text) {
    return text
        // Escapar HTML para seguridad
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        // Negritas: **texto** o __texto__
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/__(.+?)__/g, '<strong>$1</strong>')
        // Cursivas: *texto* o _texto_
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/_(.+?)_/g, '<em>$1</em>')
        // Encabezados
        .replace(/^### (.+)$/gm, '<h4 class="font-bold text-base mt-3 mb-1">$1</h4>')
        .replace(/^## (.+)$/gm, '<h3 class="font-bold text-lg mt-4 mb-2">$1</h3>')
        .replace(/^# (.+)$/gm, '<h2 class="font-bold text-xl mt-4 mb-2">$1</h2>')
        // Listas con guiones
        .replace(/^- (.+)$/gm, '<li class="ml-4">$1</li>')
        // Saltos de línea
        .replace(/\n\n/g, '</p><p class="mb-2">')
        .replace(/\n/g, '<br>')
        // Envolver en párrafo
        .replace(/^/, '<p class="mb-2">')
        .replace(/$/, '</p>');
}

// --- LÓGICA DE JUEGOS ---
function registerPlayer() {
    const alias = document.getElementById('alias-input').value.trim();
    if (alias.length < 2) return;
    currentLeadScore.alias = alias;
    currentLeadScore.displayName = alias.split(/[, ]+/)[0];
    showScreen('screen-difficulty');
}

function selectSector(sector) { currentLeadScore.sector = sector; continueToNextScreen(); }

// Variables para el Juego 3 (Impact Prioritizer)
let impactGamePlacements = {};
let impactItemsToPlace = 3; // Cantidad de items a colocar según dificultad

function setupImpactGame() {
    // Resetear estado
    impactGamePlacements = {};

    // Determinar cantidad de items según dificultad
    const settings = DIFFICULTY_SETTINGS[currentDifficulty];
    impactItemsToPlace = settings?.game3_items || 3;

    // Mostrar UI del juego, ocultar resumen
    document.getElementById('impact-game-ui').classList.remove('hidden');
    document.getElementById('impact-game-summary').classList.add('hidden');

    // Seleccionar casos de uso aleatorios
    const shuffledCases = shuffleArray([...IMPACT_GAME_DATA]);
    const selectedCases = shuffledCases.slice(0, Math.min(6, shuffledCases.length));

    // Poblar la lista de items
    const itemsList = document.getElementById('impact-items-list');
    itemsList.innerHTML = '';

    selectedCases.forEach(useCase => {
        const item = document.createElement('div');
        item.className = 'impact-item';
        item.id = useCase.id;
        item.draggable = true;
        item.dataset.correct = useCase.correctQuadrant;
        item.textContent = useCase.text;
        itemsList.appendChild(item);
    });

    // Limpiar las zonas de drop
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.innerHTML = '';
    });

    // Actualizar contador
    updateImpactCounter();

    // Ocultar botón de confirmar
    document.getElementById('confirm-impact-btn').classList.add('hidden');

    // Configurar drag and drop
    setupDragAndDrop();
}

function setupDragAndDrop() {
    const itemsList = document.getElementById('impact-items-list');
    const dropZones = document.querySelectorAll('.drop-zone');

    // Eventos para los items
    itemsList.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('impact-item')) {
            e.target.classList.add('dragging');
            e.dataTransfer.setData('text/plain', e.target.id);
        }
    });

    itemsList.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('impact-item')) {
            e.target.classList.remove('dragging');
        }
    });

    // Eventos para las zonas de drop
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('over');

            const itemId = e.dataTransfer.getData('text/plain');
            const item = document.getElementById(itemId);

            if (item) {
                // Mover item a la zona
                zone.appendChild(item);
                item.classList.add('in-matrix');
                item.draggable = false;

                // Registrar la colocación
                impactGamePlacements[itemId] = zone.dataset.quadrant;

                // Permitir devolver el item al hacer clic
                item.addEventListener('click', () => returnItemToList(item));

                updateImpactCounter();
            }
        });
    });
}

function returnItemToList(item) {
    const itemsList = document.getElementById('impact-items-list');
    itemsList.appendChild(item);
    item.classList.remove('in-matrix');
    item.draggable = true;

    // Eliminar del registro de colocaciones
    delete impactGamePlacements[item.id];

    // Remover el listener de clic
    item.replaceWith(item.cloneNode(true));

    updateImpactCounter();
}

function updateImpactCounter() {
    const placed = Object.keys(impactGamePlacements).length;
    const counter = document.getElementById('impact-items-counter');
    const confirmBtn = document.getElementById('confirm-impact-btn');

    counter.textContent = `Colocados: ${placed}/${impactItemsToPlace}`;

    if (placed >= impactItemsToPlace) {
        confirmBtn.classList.remove('hidden');
    } else {
        confirmBtn.classList.add('hidden');
    }
}

function confirmImpactGame() {
    let score = 0;
    let correctCount = 0;
    const feedbackItems = [];

    // Descripciones de los cuadrantes
    const quadrantDescriptions = {
        'q1': 'Los proyectos Quick Win tienen alto impacto con poco esfuerzo. Son ideales para comenzar tu estrategia de IA.',
        'q2': 'Los proyectos Estratégicos requieren alta inversión pero generan gran valor a largo plazo.',
        'q3': 'Los proyectos de Relleno son fáciles pero con bajo impacto. Útiles para ganar experiencia.',
        'q4': 'Los proyectos a Evitar requieren mucho esfuerzo con poco retorno. No son prioritarios.'
    };

    // Evaluar cada colocación
    Object.entries(impactGamePlacements).forEach(([itemId, quadrant]) => {
        const item = document.getElementById(itemId);
        const correctQuadrant = item?.dataset.correct;
        const isCorrect = quadrant === correctQuadrant;
        const itemScore = isCorrect ? 200 : -50;

        if (isCorrect) {
            correctCount++;
        }
        score += itemScore;

        feedbackItems.push({
            text: item?.textContent || itemId,
            placed: quadrant,
            correct: correctQuadrant,
            isCorrect,
            score: itemScore,
            explanation: quadrantDescriptions[correctQuadrant]
        });
    });

    // Bono por perfecto
    const bonus = (correctCount === Object.keys(impactGamePlacements).length && correctCount > 0) ? 300 : 0;
    score += bonus;

    currentGameScore.game3 = score;
    updateTotalGameScore();

    // Mostrar feedback
    const feedbackContent = document.getElementById('impact-feedback-content');
    const quadrantNames = {
        'q1': 'Quick Win',
        'q2': 'Estratégico',
        'q3': 'Relleno',
        'q4': 'Evitar'
    };

    feedbackContent.innerHTML = feedbackItems.map(item => {
        const icon = item.isCorrect ? '✅' : '❌';
        const scoreText = item.score > 0 ? `+${item.score}` : `${item.score}`;
        const scoreColor = item.isCorrect ? 'text-green-700' : 'text-red-700';
        const bgColor = item.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
        const placedName = quadrantNames[item.placed] || item.placed;
        const correctName = quadrantNames[item.correct] || item.correct;

        let statusText;
        if (item.isCorrect) {
            statusText = `<strong>¡Correcto!</strong> ${item.explanation}`;
        } else {
            statusText = `<strong>Incorrecto.</strong> Lo colocaste en "${placedName}", pero pertenece a "${correctName}". ${item.explanation}`;
        }

        return `
            <div class="p-3 border rounded-lg ${bgColor}">
                <p class="font-semibold">"${item.text}"</p>
                <p class="text-xs ${item.isCorrect ? 'text-green-700' : 'text-red-700'} mt-1">
                    ${icon} ${statusText}
                </p>
                <span class="font-bold ${scoreColor}">${scoreText}</span>
            </div>
        `;
    }).join('');

    // Actualizar puntaje y bono
    document.getElementById('impact-final-score').textContent = score;

    // Ocultar UI del juego, mostrar resumen
    document.getElementById('impact-game-ui').classList.add('hidden');
    document.getElementById('impact-game-summary').classList.remove('hidden');
}

function togglePainPoint(element, painPoint) {
    const maxSelections = 3;
    const index = selectedPainPoints.indexOf(painPoint);

    if (index > -1) {
        // Deseleccionar
        selectedPainPoints.splice(index, 1);
        element.classList.remove('selected');
    } else if (selectedPainPoints.length < maxSelections) {
        // Seleccionar
        selectedPainPoints.push(painPoint);
        element.classList.add('selected');
    }

    // Actualizar contador
    const counter = document.getElementById('pain-point-counter');
    counter.textContent = `Selecciona tus 3 principales desafíos: (${selectedPainPoints.length}/${maxSelections})`;

    // Mostrar/ocultar botón de confirmar
    const confirmBtn = document.getElementById('confirm-pain-btn');
    if (selectedPainPoints.length === maxSelections) {
        confirmBtn.classList.remove('hidden');
    } else {
        confirmBtn.classList.add('hidden');
    }
}

function confirmPainPoints() { currentLeadScore.painPoints = selectedPainPoints; continueToNextScreen(); }

// JUEGO 4: CONECTOR GENAI
let selectedTask = null, selectedModel = null, genAiConnections = {}, genAiCorrectCount = 0, genAiScore = 0;
function setupGenAIGame() {
    genAiConnections = {}; genAiCorrectCount = 0; genAiScore = 0; selectedTask = null; selectedModel = null;
    document.getElementById('genai-game-ui').classList.remove('hidden');
    document.getElementById('genai-game-summary').classList.add('hidden');
    document.getElementById('genai-svg-canvas').innerHTML = '';
    const tasksContainer = document.getElementById('genai-tasks');
    tasksContainer.innerHTML = '<h3>Tarea de Negocio</h3>';
    GENAI_GAME_DATA.tasks.forEach(task => { tasksContainer.innerHTML += `<div class="genai-item" id="${task.id}" data-type="task" data-correct="${task.correctModel}">${task.text}</div>`; });
    const modelsContainer = document.getElementById('genai-models');
    modelsContainer.innerHTML = '<h3>Modelo de IA</h3>';
    shuffleArray([...GENAI_GAME_DATA.models]).forEach(model => { modelsContainer.innerHTML += `<div class="genai-item" id="${model.id}" data-type="model">${model.text}</div>`; });
}
function handleGenAIGameClick(item) {
    if (item.classList.contains('connected')) {
        unconnectGenAIItems(item);
        return;
    }
    const type = item.dataset.type;
    if (type === 'task') {
        if (selectedTask) selectedTask.classList.remove('selected');
        selectedTask = (selectedTask === item) ? null : item;
        if(selectedTask) selectedTask.classList.add('selected');
    } else if (type === 'model') {
        if (selectedModel) selectedModel.classList.remove('selected');
        selectedModel = (selectedModel === item) ? null : item;
        if(selectedModel) selectedModel.classList.add('selected');
    }
    if (selectedTask && selectedModel) connectGenAIItems();
}
function unconnectGenAIItems(clickedItem) {
    const isTask = clickedItem.dataset.type === 'task';
    let taskId = isTask ? clickedItem.id : Object.keys(genAiConnections).find(key => genAiConnections[key].selectedModelId === clickedItem.id);
    if (!taskId || !genAiConnections[taskId]) return;
    const { selectedModelId, scoreChange, isCorrect } = genAiConnections[taskId];
    genAiScore -= scoreChange;
    if (isCorrect) genAiCorrectCount--;
    delete genAiConnections[taskId];
    document.getElementById(taskId)?.classList.remove('connected', 'pointer-events-none');
    document.getElementById(selectedModelId)?.classList.remove('connected', 'pointer-events-none');
    document.getElementById(`line-${taskId}`)?.remove();
}
function connectGenAIItems() {
    const taskId = selectedTask.id, modelId = selectedModel.id, isCorrect = (modelId === selectedTask.dataset.correct);
    const scoreChange = isCorrect ? 500 : -100;
    genAiScore += scoreChange;
    if (isCorrect) genAiCorrectCount++;
    genAiConnections[taskId] = { selectedModelId: modelId, scoreChange, isCorrect };
    drawSVGLine(selectedTask, selectedModel, isCorrect);
    // Solo bloquear la tarea, el modelo puede ser reutilizado
    selectedTask.classList.add('connected', 'pointer-events-none');
    selectedTask.classList.remove('selected');
    selectedModel.classList.remove('selected');
    selectedTask = null; selectedModel = null;
    if (Object.keys(genAiConnections).length === GENAI_GAME_DATA.tasks.length) setTimeout(showGenAISummary, 500);
}
function drawSVGLine(el1, el2, isCorrect) {
    const svg = document.getElementById('genai-svg-canvas');
    const rect = svg.getBoundingClientRect();
    const el1Rect = el1.getBoundingClientRect();
    const el2Rect = el2.getBoundingClientRect();

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.id = `line-${el1.id}`;

    // Coordenadas del punto de inicio (lado derecho del elemento 1)
    line.setAttribute('x1', el1Rect.right - rect.left);
    line.setAttribute('y1', el1Rect.top - rect.top + el1Rect.height / 2);

    // Coordenadas del punto final (lado izquierdo del elemento 2)
    line.setAttribute('x2', el2Rect.left - rect.left);
    line.setAttribute('y2', el2Rect.top - rect.top + el2Rect.height / 2);

    line.setAttribute('class', `connector-line ${isCorrect ? 'connector-line-correct' : 'connector-line-incorrect'}`);
    svg.appendChild(line);
}
function showGenAISummary() {
    const bonus = (genAiCorrectCount === GENAI_GAME_DATA.tasks.length) ? 500 : 0;
    currentGameScore.game4 = genAiScore + bonus;
    updateTotalGameScore();
    let feedbackHTML = '';
    GENAI_GAME_DATA.tasks.forEach(task => {
        const result = genAiConnections[task.id], selectedModel = GENAI_GAME_DATA.models.find(m => m.id === result.selectedModelId), correctModel = GENAI_GAME_DATA.models.find(m => m.id === task.correctModel);
        const icon = result.isCorrect ? '✅' : '❌', scoreText = result.isCorrect ? '+500' : '-100', color = result.isCorrect ? 'green' : 'red';
        const statusText = result.isCorrect ? `<strong>¡Correcto!</strong> ${task.explanation}` : `<strong>Incorrecto:</strong> La respuesta correcta era <em>${correctModel.text}</em>. ${task.explanation}`;
        feedbackHTML += `<div class="p-3 border rounded-lg"><p class="font-semibold">"${task.text}"</p><p class="text-xs text-${color}-700 mt-1">${icon} ${statusText}</p><span class="font-bold text-${color}-700">${scoreText}</span></div>`;
    });
    document.getElementById('genai-feedback-content').innerHTML = feedbackHTML;
    document.getElementById('genai-final-score').innerText = currentGameScore.game4;
    document.getElementById('genai-bonus-text').innerText = bonus > 0 ? "¡+500 Bono Perfecto!" : "";
    document.getElementById('genai-game-ui').classList.add('hidden');
    document.getElementById('genai-game-summary').classList.remove('hidden');
}

// JUEGO 5: NLP - Clasificador de Tickets
let nlpTickets = [];
let nlpCurrentRound = 0;
let nlpScore = 0;
let nlpCorrectCount = 0;
let nlpTimerInterval = null;
let nlpTimeRemaining = 0;
let nlpResults = [];

function setupNLPGame() {
    // Resetear estado
    nlpCurrentRound = 0;
    nlpScore = 0;
    nlpCorrectCount = 0;
    nlpResults = [];

    // Obtener configuración de dificultad
    const settings = DIFFICULTY_SETTINGS[currentDifficulty];
    const ticketCount = settings?.game5_tickets || 5;
    nlpTimeRemaining = settings?.game5_duration || 20000;

    // Seleccionar tickets aleatorios
    nlpTickets = shuffleArray([...NLP_GAME_DATA]).slice(0, ticketCount);

    // Mostrar UI del juego, ocultar resumen
    document.getElementById('nlp-game-ui').classList.remove('hidden');
    document.getElementById('nlp-game-summary').classList.add('hidden');

    // Habilitar botones
    document.querySelectorAll('#nlp-buttons button').forEach(btn => {
        btn.disabled = false;
    });

    // Iniciar primera ronda
    showNLPTicket();
    startNLPTimer();
}

function showNLPTicket() {
    if (nlpCurrentRound >= nlpTickets.length) {
        endNLPGame();
        return;
    }

    const ticket = nlpTickets[nlpCurrentRound];
    document.getElementById('nlp-ticket-text').textContent = ticket.text;
    document.getElementById('nlp-round-counter').textContent = `Ticket ${nlpCurrentRound + 1} / ${nlpTickets.length}`;
    document.getElementById('nlp-feedback-text').textContent = '';
}

function startNLPTimer() {
    const timerBar = document.getElementById('nlp-timer-bar');
    const totalTime = nlpTimeRemaining;
    const startTime = Date.now();

    // Limpiar timer anterior
    if (nlpTimerInterval) {
        clearInterval(nlpTimerInterval);
    }

    nlpTimerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, totalTime - elapsed);
        const percentage = (remaining / totalTime) * 100;

        timerBar.style.width = `${percentage}%`;

        // Cambiar color cuando queda poco tiempo
        if (percentage < 20) {
            timerBar.style.backgroundColor = '#EF4444';
        } else if (percentage < 50) {
            timerBar.style.backgroundColor = '#F59E0B';
        } else {
            timerBar.style.backgroundColor = 'var(--cchia-blue-medium)';
        }

        if (remaining <= 0) {
            endNLPGame();
        }
    }, 100);
}

function handleNLPClassification(selectedCategory) {
    if (nlpCurrentRound >= nlpTickets.length) return;

    const ticket = nlpTickets[nlpCurrentRound];
    const isCorrect = selectedCategory === ticket.category;

    // Calcular puntaje
    const pointsEarned = isCorrect ? 300 : -100;
    nlpScore += pointsEarned;

    if (isCorrect) {
        nlpCorrectCount++;
    }

    // Guardar resultado
    nlpResults.push({
        text: ticket.text,
        correctCategory: ticket.category,
        selectedCategory: selectedCategory,
        isCorrect: isCorrect,
        score: pointsEarned,
        explanation: ticket.explanation
    });

    // Mostrar feedback visual
    const feedbackText = document.getElementById('nlp-feedback-text');
    if (isCorrect) {
        feedbackText.textContent = '✅ ¡Correcto!';
        feedbackText.className = 'text-2xl font-extrabold text-green-600';
    } else {
        feedbackText.textContent = `❌ Era: ${ticket.category}`;
        feedbackText.className = 'text-2xl font-extrabold text-red-600';
    }

    // Avanzar a siguiente ticket después de breve pausa
    nlpCurrentRound++;
    setTimeout(() => {
        showNLPTicket();
    }, 800);
}

function endNLPGame() {
    // Detener timer
    if (nlpTimerInterval) {
        clearInterval(nlpTimerInterval);
        nlpTimerInterval = null;
    }

    // Deshabilitar botones
    document.querySelectorAll('#nlp-buttons button').forEach(btn => {
        btn.disabled = true;
    });

    // Bono por perfecto
    const bonus = (nlpCorrectCount === nlpTickets.length && nlpTickets.length > 0) ? 500 : 0;
    nlpScore += bonus;

    // Guardar puntaje
    currentGameScore.game5 = nlpScore;
    updateTotalGameScore();

    // Mostrar resumen
    showNLPSummary(bonus);
}

function showNLPSummary(bonus) {
    // Actualizar puntaje
    document.getElementById('nlp-final-score').textContent = nlpScore;
    document.getElementById('nlp-bonus-text').textContent = bonus > 0 ? '¡+500 Bono Perfecto!' : '';

    // Generar feedback detallado
    const feedbackContent = document.getElementById('nlp-feedback-content');
    feedbackContent.innerHTML = nlpResults.map(result => {
        const icon = result.isCorrect ? '✅' : '❌';
        const scoreText = result.score > 0 ? `+${result.score}` : `${result.score}`;
        const bgColor = result.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
        const textColor = result.isCorrect ? 'text-green-700' : 'text-red-700';

        let statusText;
        if (result.isCorrect) {
            statusText = `<strong>¡Correcto!</strong> ${result.explanation}`;
        } else {
            statusText = `<strong>Incorrecto.</strong> Clasificaste como "${result.selectedCategory}", pero era "${result.correctCategory}". ${result.explanation}`;
        }

        return `
            <div class="p-3 border rounded-lg ${bgColor}">
                <p class="font-semibold text-sm">"${result.text.substring(0, 80)}..."</p>
                <p class="text-xs ${textColor} mt-1">${icon} ${statusText}</p>
                <span class="font-bold ${textColor}">${scoreText}</span>
            </div>
        `;
    }).join('');

    // Ocultar UI del juego, mostrar resumen
    document.getElementById('nlp-game-ui').classList.add('hidden');
    document.getElementById('nlp-game-summary').classList.remove('hidden');
}

// JUEGO 6: ANOMALY DETECTOR
let anomalyRounds = [];
let anomalyCurrentRound = 0;
let anomalyScore = 0;
let anomalyCorrectCount = 0;
let anomalyTimerInterval = null;
let anomalyTimeRemaining = 0;
let anomalyResults = [];
let anomalyRoundActive = false;

function setupAnomalyGame() {
    // Resetear estado
    anomalyCurrentRound = 0;
    anomalyScore = 0;
    anomalyCorrectCount = 0;
    anomalyResults = [];
    anomalyRoundActive = false;

    // Obtener configuración de dificultad
    const settings = DIFFICULTY_SETTINGS[currentDifficulty];
    anomalyTimeRemaining = settings?.game6_duration || 5000;

    // Seleccionar rondas aleatorias (5 rondas)
    anomalyRounds = shuffleArray([...ANOMALY_GAME_DATA]).slice(0, 5);

    // Mostrar UI del juego, ocultar resumen
    document.getElementById('anomaly-game-ui').classList.remove('hidden');
    document.getElementById('anomaly-game-summary').classList.add('hidden');

    // Iniciar primera ronda
    showAnomalyRound();
}

function showAnomalyRound() {
    if (anomalyCurrentRound >= anomalyRounds.length) {
        endAnomalyGame();
        return;
    }

    anomalyRoundActive = true;
    const round = anomalyRounds[anomalyCurrentRound];

    // Actualizar contador
    document.getElementById('anomaly-round-counter').textContent = `Ronda ${anomalyCurrentRound + 1} / ${anomalyRounds.length}`;
    document.getElementById('anomaly-feedback-text').textContent = '';

    // Crear grilla 3x3 con una anomalía
    const grid = document.getElementById('anomaly-grid');
    grid.innerHTML = '';

    // Generar posición aleatoria para la anomalía
    const anomalyPosition = Math.floor(Math.random() * 9);

    for (let i = 0; i < 9; i++) {
        const item = document.createElement('div');
        item.className = 'anomaly-item';

        if (i === anomalyPosition) {
            item.textContent = round.anomaly;
            item.dataset.isAnomaly = 'true';
        } else {
            item.textContent = round.normal;
            item.dataset.isAnomaly = 'false';
        }

        item.addEventListener('click', () => handleAnomalyClick(item, round));
        grid.appendChild(item);
    }

    // Iniciar timer
    startAnomalyTimer();
}

function startAnomalyTimer() {
    const timerBar = document.getElementById('anomaly-timer-bar');
    const settings = DIFFICULTY_SETTINGS[currentDifficulty];
    const totalTime = settings?.game6_duration || 5000;
    const startTime = Date.now();

    // Limpiar timer anterior
    if (anomalyTimerInterval) {
        clearInterval(anomalyTimerInterval);
    }

    // Reset timer bar
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = 'var(--cchia-blue-medium)';

    anomalyTimerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, totalTime - elapsed);
        const percentage = (remaining / totalTime) * 100;

        timerBar.style.width = `${percentage}%`;

        // Cambiar color cuando queda poco tiempo
        if (percentage < 20) {
            timerBar.style.backgroundColor = '#EF4444';
        } else if (percentage < 50) {
            timerBar.style.backgroundColor = '#F59E0B';
        } else {
            timerBar.style.backgroundColor = 'var(--cchia-blue-medium)';
        }

        if (remaining <= 0) {
            // Tiempo agotado para esta ronda
            handleAnomalyTimeout();
        }
    }, 50);
}

function handleAnomalyTimeout() {
    if (!anomalyRoundActive) return;

    anomalyRoundActive = false;
    clearInterval(anomalyTimerInterval);

    const round = anomalyRounds[anomalyCurrentRound];

    // Registrar timeout como incorrecto
    anomalyResults.push({
        round: anomalyCurrentRound + 1,
        normal: round.normal,
        anomaly: round.anomaly,
        isCorrect: false,
        score: -100,
        explanation: round.explanation,
        timedOut: true
    });

    anomalyScore -= 100;

    // Mostrar feedback
    document.getElementById('anomaly-feedback-text').textContent = '⏱️ ¡Tiempo agotado!';
    document.getElementById('anomaly-feedback-text').className = 'text-3xl font-extrabold text-yellow-600';

    // Avanzar a siguiente ronda
    anomalyCurrentRound++;
    setTimeout(() => {
        showAnomalyRound();
    }, 1000);
}

function handleAnomalyClick(item, round) {
    if (!anomalyRoundActive) return;

    anomalyRoundActive = false;
    clearInterval(anomalyTimerInterval);

    const isCorrect = item.dataset.isAnomaly === 'true';
    const pointsEarned = isCorrect ? 400 : -150;
    anomalyScore += pointsEarned;

    if (isCorrect) {
        anomalyCorrectCount++;
        item.classList.add('correct');
    } else {
        item.classList.add('incorrect');
        // Mostrar cuál era la correcta
        document.querySelectorAll('#anomaly-grid .anomaly-item').forEach(el => {
            if (el.dataset.isAnomaly === 'true') {
                el.classList.add('correct');
            }
        });
    }

    // Registrar resultado
    anomalyResults.push({
        round: anomalyCurrentRound + 1,
        normal: round.normal,
        anomaly: round.anomaly,
        isCorrect: isCorrect,
        score: pointsEarned,
        explanation: round.explanation,
        timedOut: false
    });

    // Mostrar feedback
    const feedbackText = document.getElementById('anomaly-feedback-text');
    if (isCorrect) {
        feedbackText.textContent = '✅ ¡Encontrado!';
        feedbackText.className = 'text-3xl font-extrabold text-green-600';
    } else {
        feedbackText.textContent = '❌ ¡Fallaste!';
        feedbackText.className = 'text-3xl font-extrabold text-red-600';
    }

    // Avanzar a siguiente ronda
    anomalyCurrentRound++;
    setTimeout(() => {
        showAnomalyRound();
    }, 1000);
}

function endAnomalyGame() {
    // Detener timer
    if (anomalyTimerInterval) {
        clearInterval(anomalyTimerInterval);
        anomalyTimerInterval = null;
    }

    // Bono por perfecto
    const bonus = (anomalyCorrectCount === anomalyRounds.length && anomalyRounds.length > 0) ? 500 : 0;
    anomalyScore += bonus;

    // Guardar puntaje
    currentGameScore.game6 = anomalyScore;
    updateTotalGameScore();

    // Mostrar resumen
    showAnomalySummary(bonus);
}

function showAnomalySummary(bonus) {
    // Actualizar puntaje
    document.getElementById('anomaly-final-score').textContent = anomalyScore;
    document.getElementById('anomaly-bonus-text').textContent = bonus > 0 ? '¡+500 Bono Perfecto!' : '';

    // Generar feedback detallado
    const feedbackContainer = document.getElementById('anomaly-game-summary');

    // Buscar si ya existe el contenedor de feedback, si no, crearlo
    let feedbackSection = feedbackContainer.querySelector('.anomaly-feedback-section');
    if (!feedbackSection) {
        feedbackSection = document.createElement('div');
        feedbackSection.className = 'anomaly-feedback-section mb-6';
        feedbackSection.innerHTML = `
            <h2 class="text-2xl font-bold text-[--cchia-blue-dark] mb-4 text-center">Análisis de tus Rondas</h2>
            <div id="anomaly-feedback-content" class="space-y-3 max-h-96 overflow-y-auto"></div>
            <div class="mt-6 p-4 bg-blue-50 border-l-4 border-[--cchia-blue-medium] rounded">
                <p class="text-sm font-semibold text-[--cchia-blue-dark] mb-2">💡 Aprendizaje Clave:</p>
                <p class="text-sm text-[--cchia-text-dark]">La <strong>Visión por Computadora</strong> permite a las máquinas "ver" y detectar patrones anómalos. En la industria, esto se usa para control de calidad, detección de defectos en manufactura, y monitoreo de seguridad en tiempo real.</p>
            </div>
        `;
        // Insertar antes del botón
        const continueBtn = feedbackContainer.querySelector('#anomaly-continue-btn');
        continueBtn.parentNode.insertBefore(feedbackSection, continueBtn);
    }

    const feedbackContent = feedbackSection.querySelector('#anomaly-feedback-content');
    feedbackContent.innerHTML = anomalyResults.map(result => {
        const icon = result.isCorrect ? '✅' : (result.timedOut ? '⏱️' : '❌');
        const scoreText = result.score > 0 ? `+${result.score}` : `${result.score}`;
        const bgColor = result.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
        const textColor = result.isCorrect ? 'text-green-700' : 'text-red-700';

        let statusText;
        if (result.isCorrect) {
            statusText = `<strong>¡Correcto!</strong> ${result.explanation}`;
        } else if (result.timedOut) {
            statusText = `<strong>Tiempo agotado.</strong> La anomalía era ${result.anomaly}. ${result.explanation}`;
        } else {
            statusText = `<strong>Incorrecto.</strong> La anomalía era ${result.anomaly}. ${result.explanation}`;
        }

        return `
            <div class="p-3 border rounded-lg ${bgColor}">
                <p class="font-semibold">Ronda ${result.round}: ${result.normal} vs ${result.anomaly}</p>
                <p class="text-xs ${textColor} mt-1">${icon} ${statusText}</p>
                <span class="font-bold ${textColor}">${scoreText}</span>
            </div>
        `;
    }).join('');

    // Ocultar UI del juego, mostrar resumen
    document.getElementById('anomaly-game-ui').classList.add('hidden');
    document.getElementById('anomaly-game-summary').classList.remove('hidden');
}

// JUEGO 7: DATA CLASSIFIER
let dataRounds = [];
let dataCurrentRound = 0;
let dataScore = 0;
let dataCorrectCount = 0;
let dataBadFound = 0;
let dataTotalBad = 0;
let dataTimerInterval = null;
let dataResults = [];
let dataRoundActive = false;

function setupDataGame() {
    // Resetear estado
    dataCurrentRound = 0;
    dataScore = 0;
    dataCorrectCount = 0;
    dataResults = [];
    dataRoundActive = false;

    // Seleccionar rondas aleatorias (5 rondas)
    dataRounds = shuffleArray([...DATA_CLASSIFIER_GAME_DATA]).slice(0, 5);

    // Mostrar UI del juego, ocultar resumen
    document.getElementById('data-game-ui').classList.remove('hidden');
    document.getElementById('data-game-summary').classList.add('hidden');

    // Iniciar primera ronda
    showDataRound();
}

function showDataRound() {
    if (dataCurrentRound >= dataRounds.length) {
        endDataGame();
        return;
    }

    dataRoundActive = true;
    dataBadFound = 0;
    const round = dataRounds[dataCurrentRound];
    dataTotalBad = round.badData.length;

    // Actualizar contador
    document.getElementById('data-round-counter').textContent = `Ronda ${dataCurrentRound + 1} / ${dataRounds.length}: ${round.theme}`;
    document.getElementById('data-feedback-text').textContent = `Encuentra ${dataTotalBad} datos basura`;
    document.getElementById('data-feedback-text').className = 'text-xl font-bold text-[--cchia-blue-medium]';

    // Crear grilla 3x3 mezclando datos buenos y malos
    const grid = document.getElementById('data-grid');
    grid.innerHTML = '';

    // Seleccionar datos para esta ronda
    const goodToShow = shuffleArray([...round.goodData]).slice(0, 6);
    const allData = [...goodToShow, ...round.badData];
    const shuffledData = shuffleArray(allData);

    shuffledData.forEach((data, index) => {
        const card = document.createElement('div');
        card.className = 'data-card';
        card.textContent = data || '(vacío)';

        const isBad = round.badData.includes(data);
        card.dataset.isBad = isBad ? 'true' : 'false';
        card.dataset.value = data;

        card.addEventListener('click', () => handleDataClick(card, round));
        grid.appendChild(card);
    });

    // Iniciar timer
    startDataTimer();
}

function startDataTimer() {
    const timerBar = document.getElementById('data-timer-bar');
    const settings = DIFFICULTY_SETTINGS[currentDifficulty];
    const totalTime = settings?.game7_duration || 8000;
    const startTime = Date.now();

    // Limpiar timer anterior
    if (dataTimerInterval) {
        clearInterval(dataTimerInterval);
    }

    // Reset timer bar
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = 'var(--cchia-blue-medium)';

    dataTimerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, totalTime - elapsed);
        const percentage = (remaining / totalTime) * 100;

        timerBar.style.width = `${percentage}%`;

        // Cambiar color cuando queda poco tiempo
        if (percentage < 20) {
            timerBar.style.backgroundColor = '#EF4444';
        } else if (percentage < 50) {
            timerBar.style.backgroundColor = '#F59E0B';
        } else {
            timerBar.style.backgroundColor = 'var(--cchia-blue-medium)';
        }

        if (remaining <= 0) {
            handleDataTimeout();
        }
    }, 50);
}

function handleDataTimeout() {
    if (!dataRoundActive) return;

    dataRoundActive = false;
    clearInterval(dataTimerInterval);

    const round = dataRounds[dataCurrentRound];
    const foundAll = dataBadFound === dataTotalBad;
    const roundScore = foundAll ? 300 : (dataBadFound * 100) - ((dataTotalBad - dataBadFound) * 50);

    if (foundAll) {
        dataCorrectCount++;
    }

    dataScore += roundScore;

    // Registrar resultado
    dataResults.push({
        round: dataCurrentRound + 1,
        theme: round.theme,
        badData: round.badData,
        found: dataBadFound,
        total: dataTotalBad,
        isComplete: foundAll,
        score: roundScore,
        explanation: round.explanation,
        timedOut: true
    });

    // Mostrar feedback
    const feedbackText = document.getElementById('data-feedback-text');
    if (foundAll) {
        feedbackText.textContent = '✅ ¡Todos encontrados!';
        feedbackText.className = 'text-2xl font-extrabold text-green-600';
    } else {
        feedbackText.textContent = `⏱️ Tiempo: ${dataBadFound}/${dataTotalBad}`;
        feedbackText.className = 'text-2xl font-extrabold text-yellow-600';
    }

    // Mostrar cuáles eran los datos basura
    document.querySelectorAll('#data-grid .data-card').forEach(card => {
        if (card.dataset.isBad === 'true' && !card.classList.contains('correct')) {
            card.classList.add('missed');
        }
    });

    // Avanzar a siguiente ronda
    dataCurrentRound++;
    setTimeout(() => {
        showDataRound();
    }, 1500);
}

function handleDataClick(card, round) {
    if (!dataRoundActive) return;
    if (card.classList.contains('correct') || card.classList.contains('incorrect')) return;

    const isBad = card.dataset.isBad === 'true';

    if (isBad) {
        // Encontró dato basura
        card.classList.add('correct');
        dataBadFound++;
        dataScore += 100;

        // Verificar si encontró todos
        if (dataBadFound === dataTotalBad) {
            // Ronda completada exitosamente
            dataRoundActive = false;
            clearInterval(dataTimerInterval);
            dataCorrectCount++;

            // Bono por velocidad (completar antes del tiempo)
            const speedBonus = 200;
            dataScore += speedBonus;

            // Registrar resultado
            dataResults.push({
                round: dataCurrentRound + 1,
                theme: round.theme,
                badData: round.badData,
                found: dataBadFound,
                total: dataTotalBad,
                isComplete: true,
                score: (dataTotalBad * 100) + speedBonus,
                explanation: round.explanation,
                timedOut: false
            });

            // Mostrar feedback
            document.getElementById('data-feedback-text').textContent = '✅ ¡Perfecto! +200 bono';
            document.getElementById('data-feedback-text').className = 'text-2xl font-extrabold text-green-600';

            // Avanzar a siguiente ronda
            dataCurrentRound++;
            setTimeout(() => {
                showDataRound();
            }, 1200);
        } else {
            // Actualizar contador
            document.getElementById('data-feedback-text').textContent = `Encontrados: ${dataBadFound}/${dataTotalBad}`;
        }
    } else {
        // Error: clickeó dato bueno
        card.classList.add('incorrect');
        dataScore -= 100;

        // Feedback visual
        document.getElementById('data-feedback-text').textContent = '❌ ¡Ese era bueno! -100';
        document.getElementById('data-feedback-text').className = 'text-xl font-extrabold text-red-600';

        setTimeout(() => {
            if (dataRoundActive) {
                document.getElementById('data-feedback-text').textContent = `Encontrados: ${dataBadFound}/${dataTotalBad}`;
                document.getElementById('data-feedback-text').className = 'text-xl font-bold text-[--cchia-blue-medium]';
            }
        }, 800);
    }
}

function endDataGame() {
    // Detener timer
    if (dataTimerInterval) {
        clearInterval(dataTimerInterval);
        dataTimerInterval = null;
    }

    // Bono por perfecto (todas las rondas completas)
    const bonus = (dataCorrectCount === dataRounds.length && dataRounds.length > 0) ? 500 : 0;
    dataScore += bonus;

    // Guardar puntaje
    currentGameScore.game7 = dataScore;
    updateTotalGameScore();

    // Mostrar resumen
    showDataSummary(bonus);
}

function showDataSummary(bonus) {
    // Actualizar puntaje
    document.getElementById('data-final-score').textContent = dataScore;
    document.getElementById('data-bonus-text').textContent = bonus > 0 ? '¡+500 Bono Perfecto!' : '';

    // Generar feedback detallado
    const feedbackContent = document.getElementById('data-feedback-content');
    feedbackContent.innerHTML = dataResults.map(result => {
        const icon = result.isComplete ? '✅' : (result.timedOut ? '⏱️' : '❌');
        const scoreText = result.score > 0 ? `+${result.score}` : `${result.score}`;
        const bgColor = result.isComplete ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200';
        const textColor = result.isComplete ? 'text-green-700' : 'text-yellow-700';

        let statusText;
        if (result.isComplete && !result.timedOut) {
            statusText = `<strong>¡Perfecto!</strong> Encontraste los ${result.total} datos basura a tiempo. ${result.explanation}`;
        } else if (result.isComplete) {
            statusText = `<strong>¡Completo!</strong> Encontraste todos justo a tiempo. ${result.explanation}`;
        } else {
            statusText = `<strong>Incompleto.</strong> Encontraste ${result.found}/${result.total}. Los datos basura eran: ${result.badData.map(d => d || '(vacío)').join(', ')}. ${result.explanation}`;
        }

        return `
            <div class="p-3 border rounded-lg ${bgColor}">
                <p class="font-semibold">Ronda ${result.round}: ${result.theme}</p>
                <p class="text-xs ${textColor} mt-1">${icon} ${statusText}</p>
                <span class="font-bold ${textColor}">${scoreText}</span>
            </div>
        `;
    }).join('');

    // Ocultar UI del juego, mostrar resumen
    document.getElementById('data-game-ui').classList.add('hidden');
    document.getElementById('data-game-summary').classList.remove('hidden');
}
function showRoadmapScreen() {
    // Actualizar el título con el nombre del jugador
    const title = document.getElementById('roadmap-title');
    title.textContent = `¡${currentLeadScore.displayName || currentLeadScore.alias}, este es tu potencial!`;
    showScreen('screen-9');
}

// GEMINI API - Generar Ideas de Proyectos
// La API key se debe configurar en localStorage con: localStorage.setItem('GEMINI_API_KEY', 'tu-api-key')
// O crear un archivo config.js con: window.GEMINI_API_KEY = 'tu-api-key'
const GEMINI_API_KEY = window.GEMINI_API_KEY || localStorage.getItem('GEMINI_API_KEY') || '';
const GEMINI_API_URL = GEMINI_API_KEY
    ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`
    : '';

async function generateGeminiIdeas() {
    const outputContainer = document.getElementById('gemini-idea-output');
    const loader = document.getElementById('gemini-idea-loader');
    const content = document.getElementById('gemini-idea-content');
    const button = document.getElementById('gemini-idea-btn');

    // Validar que existe API key
    if (!GEMINI_API_KEY) {
        outputContainer.classList.remove('hidden');
        content.textContent = 'Error: No se ha configurado la API key de Gemini.\n\nConfigúrala con:\nlocalStorage.setItem("GEMINI_API_KEY", "tu-api-key")\n\nO crea un archivo config.js antes de app.js';
        content.classList.remove('hidden');
        return;
    }

    // Mostrar contenedor y loader
    outputContainer.classList.remove('hidden');
    loader.classList.remove('hidden');
    content.classList.add('hidden');
    button.disabled = true;

    const sector = currentLeadScore.sector || 'General';
    const painPoints = currentLeadScore.painPoints.length > 0
        ? currentLeadScore.painPoints.join(', ')
        : 'optimización de procesos';

    const prompt = `Eres un consultor experto en Inteligencia Artificial para empresas.

Genera exactamente 3 proyectos "Quick-Win" de IA para una empresa del sector "${sector}" que busca resolver estos desafíos: ${painPoints}.

Para cada proyecto incluye:
- Nombre del proyecto (corto y descriptivo)
- Descripción breve (2-3 oraciones)
- Beneficio principal esperado
- Tiempo estimado de implementación

Formato: Lista numerada, clara y concisa. Responde en español.`;

    try {
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1024
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Error API: ${response.status}`);
        }

        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No se pudo generar contenido.';

        // Convertir Markdown a HTML
        const formattedHTML = markdownToHTML(generatedText);
        content.innerHTML = formattedHTML;
        content.classList.remove('hidden');
    } catch (error) {
        console.error('Error al generar ideas:', error);
        content.textContent = `Error al conectar con Gemini API: ${error.message}\n\nVerifica tu API key y conexión a internet.`;
        content.classList.remove('hidden');
    } finally {
        loader.classList.add('hidden');
        button.disabled = false;
    }
}

// GEMINI API - Generar Borrador de Email
async function generateGeminiEmail() {
    const outputContainer = document.getElementById('gemini-email-output');
    const loader = document.getElementById('gemini-email-loader');
    const subjectInput = document.getElementById('email-subject');
    const bodyTextarea = document.getElementById('email-body');
    const button = document.getElementById('gemini-email-btn');

    // Validar que existe API key
    if (!GEMINI_API_KEY) {
        outputContainer.classList.remove('hidden');
        subjectInput.value = 'Error de configuración';
        bodyTextarea.value = 'No se ha configurado la API key de Gemini.\n\nConfigúrala con:\nlocalStorage.setItem("GEMINI_API_KEY", "tu-api-key")';
        return;
    }

    // Mostrar contenedor y loader
    outputContainer.classList.remove('hidden');
    loader.classList.remove('hidden');
    subjectInput.value = '';
    bodyTextarea.value = '';
    button.disabled = true;

    const sector = currentLeadScore.sector || 'General';
    const painPoints = currentLeadScore.painPoints.length > 0
        ? currentLeadScore.painPoints.join(', ')
        : 'optimización de procesos';
    const playerName = currentLeadScore.displayName || currentLeadScore.alias || 'Participante';
    const totalScore = currentGameScore.total;

    const prompt = `Genera un borrador de email profesional en español para proponer internamente una iniciativa de IA.

Contexto:
- Remitente: ${playerName}
- Sector de la empresa: ${sector}
- Desafíos a resolver: ${painPoints}
- Puntaje obtenido en El Desafío IA: ${totalScore} puntos

El email debe:
1. Tener un asunto atractivo y profesional
2. Explicar brevemente la oportunidad de implementar IA
3. Mencionar los desafíos específicos que se podrían resolver
4. Proponer una reunión o siguiente paso
5. Ser conciso (máximo 150 palabras en el cuerpo)

Responde EXACTAMENTE en este formato JSON:
{
  "subject": "El asunto del email aquí",
  "body": "El cuerpo del email aquí"
}

Solo responde con el JSON, sin texto adicional.`;

    try {
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 512
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Error API: ${response.status}`);
        }

        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        // Parsear el JSON de la respuesta
        const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            try {
                const emailData = JSON.parse(jsonMatch[0]);
                subjectInput.value = emailData.subject || 'Propuesta de Iniciativa de IA';
                // Convertir markdown a texto plano para el textarea
                const bodyText = emailData.body || 'No se pudo generar el contenido.';
                bodyTextarea.value = bodyText
                    .replace(/\*\*(.+?)\*\*/g, '$1')
                    .replace(/\*(.+?)\*/g, '$1')
                    .replace(/__(.+?)__/g, '$1')
                    .replace(/_(.+?)_/g, '$1');
            } catch (parseError) {
                // Si falla el parseo JSON, mostrar el texto directamente
                subjectInput.value = 'Propuesta de IA';
                bodyTextarea.value = generatedText
                    .replace(/\*\*(.+?)\*\*/g, '$1')
                    .replace(/\*(.+?)\*/g, '$1')
                    .replace(/__(.+?)__/g, '$1')
                    .replace(/_(.+?)_/g, '$1')
                    .replace(/```json/g, '')
                    .replace(/```/g, '')
                    .replace(/[{}]/g, '')
                    .replace(/"subject":|"body":/g, '')
                    .trim();
            }
        } else {
            // Si no hay JSON, usar el texto completo
            subjectInput.value = 'Propuesta de IA';
            bodyTextarea.value = generatedText
                .replace(/\*\*(.+?)\*\*/g, '$1')
                .replace(/\*(.+?)\*/g, '$1')
                .trim();
        }
    } catch (error) {
        console.error('Error al generar email:', error);
        subjectInput.value = 'Error al generar';
        bodyTextarea.value = `No se pudo generar el email.\n\nError: ${error.message}`;
    } finally {
        loader.classList.add('hidden');
        button.disabled = false;
    }
}

// GEMINI API - Generar Audio TTS
const TTS_API_URL = GEMINI_API_URL; // Usa la misma URL que la API principal

async function generateGeminiTTS() {
    const outputContainer = document.getElementById('gemini-tts-output');
    const loader = document.getElementById('gemini-tts-loader');
    const audioPlayer = document.getElementById('audio-player');
    const button = document.getElementById('gemini-tts-btn');

    // Validar que existe API key
    if (!GEMINI_API_KEY) {
        outputContainer.classList.remove('hidden');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-red-600 text-center';
        errorDiv.textContent = 'Error: No se ha configurado la API key de Gemini.';
        outputContainer.appendChild(errorDiv);
        return;
    }

    // Mostrar contenedor y loader
    outputContainer.classList.remove('hidden');
    loader.classList.remove('hidden');
    audioPlayer.classList.add('hidden');
    button.disabled = true;

    const sector = currentLeadScore.sector || 'General';
    const painPoints = currentLeadScore.painPoints.length > 0
        ? currentLeadScore.painPoints.join(', ')
        : 'optimización de procesos';
    const playerName = currentLeadScore.displayName || currentLeadScore.alias || 'Participante';
    const totalScore = currentGameScore.total;

    // Primero generamos el texto del resumen
    const textPrompt = `Genera un resumen ejecutivo corto (máximo 100 palabras) para ${playerName}, quien trabaja en el sector ${sector} y completó "El Desafío IA" con ${totalScore} puntos.

Sus principales desafíos son: ${painPoints}.

El resumen debe:
1. Felicitar por completar el desafío
2. Mencionar brevemente cómo la IA puede ayudar con sus desafíos específicos
3. Invitar a dar el siguiente paso con CChIA

Tono: Profesional pero cercano, entusiasta. Escribe en segunda persona (tú/usted).
Solo responde con el texto del resumen, sin formato ni explicaciones adicionales.`;

    try {
        // Paso 1: Generar el texto del resumen
        const textResponse = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: textPrompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 256
                }
            })
        });

        if (!textResponse.ok) {
            throw new Error(`Error API texto: ${textResponse.status}`);
        }

        const textData = await textResponse.json();
        const summaryText = textData.candidates?.[0]?.content?.parts?.[0]?.text || '';

        if (!summaryText) {
            throw new Error('No se pudo generar el resumen');
        }

        // Paso 2: Convertir texto a voz usando Web Speech API (alternativa gratuita)
        const utterance = new SpeechSynthesisUtterance(summaryText);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1;

        // Buscar una voz en español
        const voices = speechSynthesis.getVoices();
        const spanishVoice = voices.find(voice => voice.lang.startsWith('es'));
        if (spanishVoice) {
            utterance.voice = spanishVoice;
        }

        // Crear un mensaje visual mientras se reproduce
        loader.classList.add('hidden');

        // Mostrar el texto que se está leyendo
        const textDisplay = document.createElement('div');
        textDisplay.className = 'gemini-output-box mb-4 text-sm';
        textDisplay.textContent = summaryText;

        // Limpiar contenido anterior y agregar nuevo
        const existingText = outputContainer.querySelector('.gemini-output-box');
        if (existingText) existingText.remove();
        outputContainer.insertBefore(textDisplay, audioPlayer);

        // Crear controles de audio personalizados
        audioPlayer.classList.remove('hidden');
        audioPlayer.style.display = 'none'; // Ocultar el player nativo

        const playButton = document.createElement('button');
        playButton.className = 'btn btn-primary text-base px-6 py-2 mt-2';
        playButton.innerHTML = '▶️ Reproducir Resumen';

        const existingPlayBtn = outputContainer.querySelector('.tts-play-btn');
        if (existingPlayBtn) existingPlayBtn.remove();

        playButton.classList.add('tts-play-btn');
        outputContainer.appendChild(playButton);

        let isPlaying = false;
        playButton.addEventListener('click', () => {
            if (isPlaying) {
                speechSynthesis.cancel();
                playButton.innerHTML = '▶️ Reproducir Resumen';
                isPlaying = false;
            } else {
                speechSynthesis.speak(utterance);
                playButton.innerHTML = '⏹️ Detener';
                isPlaying = true;
            }
        });

        utterance.onend = () => {
            playButton.innerHTML = '▶️ Reproducir Resumen';
            isPlaying = false;
        };

    } catch (error) {
        console.error('Error al generar TTS:', error);
        loader.classList.add('hidden');

        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-red-600 text-center';
        errorDiv.textContent = `Error: ${error.message}`;
        outputContainer.appendChild(errorDiv);
    } finally {
        button.disabled = false;
    }
}

function showFinalCTAScreen() {
    // Agregar jugador actual al ranking
    if (currentLeadScore.alias) {
        // Verificar si el jugador ya existe
        const existingIndex = rankingData.findIndex(p => p.alias === currentLeadScore.alias);

        // Determinar qué juegos se jugaron según la dificultad
        const flow = GAME_FLOW[currentDifficulty];
        const playerData = {
            alias: currentLeadScore.alias,
            difficulty: currentDifficulty,
            game1: null, // Selector sin puntaje - siempre N/A
            game2: null, // Selector sin puntaje - siempre N/A
            game3: null, // Siempre N/A según requerimiento
            game4: flow.includes('screen-5') ? currentGameScore.game4 : null,
            game5: flow.includes('screen-6') ? currentGameScore.game5 : null,
            game6: flow.includes('screen-7') ? currentGameScore.game6 : null,
            game7: flow.includes('screen-8') ? currentGameScore.game7 : null,
            total: currentGameScore.total
        };

        if (existingIndex >= 0) {
            // Actualizar si el nuevo puntaje es mayor
            if (currentGameScore.total > rankingData[existingIndex].total) {
                rankingData[existingIndex] = playerData;
            }
        } else {
            rankingData.push(playerData);
        }

        // Ordenar por total descendente
        rankingData.sort((a, b) => b.total - a.total);
        saveRankingData();
    }

    // Actualizar display de puntaje final
    document.getElementById('final-score-display').textContent = currentGameScore.total;

    // Calcular posición en ranking (filtrado por dificultad actual)
    const filteredByDifficulty = rankingData
        .filter(p => p.difficulty === currentDifficulty)
        .sort((a, b) => b.total - a.total);
    const position = filteredByDifficulty.findIndex(p => p.alias === currentLeadScore.alias) + 1;
    const rankText = position > 0 ? `¡Estás en el #${position}!` : '';
    document.getElementById('final-rank-display').textContent = rankText;

    showScreen('screen-10');
}

function showRankingScreen() {
    loadRankingData();

    // Si no hay filtro seleccionado, usar la dificultad del jugador actual
    if (!rankingFilterDifficulty) {
        rankingFilterDifficulty = currentDifficulty || 'medium';
    }

    // Crear o actualizar los tabs de dificultad
    createRankingTabs();

    // Definir columnas según dificultad
    const columnsByDifficulty = {
        easy: ['#', 'Alias', 'J4', 'Puntaje Total'],
        medium: ['#', 'Alias', 'J4', 'J5', 'J6', 'J7', 'Puntaje Total'],
        hard: ['#', 'Alias', 'J4', 'J5', 'J6', 'J7', 'Puntaje Total']
    };

    const columns = columnsByDifficulty[rankingFilterDifficulty] || columnsByDifficulty.medium;

    // Actualizar encabezados de la tabla
    const tableHead = document.getElementById('full-ranking-table-head');
    tableHead.innerHTML = `<tr>${columns.map(col => `<th>${col}</th>`).join('')}</tr>`;

    // Filtrar y ordenar por dificultad seleccionada
    const filteredData = rankingData
        .filter(player => player.difficulty === rankingFilterDifficulty)
        .sort((a, b) => b.total - a.total);

    const tableBody = document.getElementById('full-ranking-table-body');
    tableBody.innerHTML = '';

    if (filteredData.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `<td colspan="${columns.length}" class="text-center text-gray-500 py-8">No hay jugadores en esta dificultad aún</td>`;
        tableBody.appendChild(emptyRow);
    } else {
        filteredData.forEach((player, index) => {
            const isCurrentPlayer = player.alias === currentLeadScore.alias;
            const row = document.createElement('tr');

            if (isCurrentPlayer) {
                row.classList.add('current-player-row');
            }

            // Función helper para mostrar N/A o el valor
            const displayScore = (score) => score === null || score === undefined ? 'N/A' : score;

            // Generar celdas según dificultad
            let rowHTML = `<td>${index + 1}</td><td>${player.alias}</td>`;

            if (rankingFilterDifficulty === 'easy') {
                rowHTML += `<td>${displayScore(player.game4)}</td>`;
            } else {
                // Medium y Hard muestran J4, J5, J6, J7
                rowHTML += `
                    <td>${displayScore(player.game4)}</td>
                    <td>${displayScore(player.game5)}</td>
                    <td>${displayScore(player.game6)}</td>
                    <td>${displayScore(player.game7)}</td>
                `;
            }

            rowHTML += `<td><strong>${player.total}</strong></td>`;
            row.innerHTML = rowHTML;

            tableBody.appendChild(row);
        });
    }

    showScreen('screen-11');
}

function createRankingTabs() {
    const screen = document.getElementById('screen-11');
    let tabsContainer = document.getElementById('ranking-difficulty-tabs');

    // Crear contenedor de tabs si no existe
    if (!tabsContainer) {
        tabsContainer = document.createElement('div');
        tabsContainer.id = 'ranking-difficulty-tabs';
        tabsContainer.className = 'flex justify-center gap-2 mb-4';

        // Insertar después del título
        const title = screen.querySelector('h1');
        title.insertAdjacentElement('afterend', tabsContainer);
    }

    const difficulties = [
        { key: 'easy', label: '🟢 Fácil' },
        { key: 'medium', label: '🟡 Medio' },
        { key: 'hard', label: '🔴 Difícil' }
    ];

    tabsContainer.innerHTML = '';

    difficulties.forEach(diff => {
        const btn = document.createElement('button');
        btn.className = `px-4 py-2 rounded-lg font-semibold transition-all ${
            rankingFilterDifficulty === diff.key
                ? 'bg-[--cchia-blue-medium] text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`;
        btn.textContent = diff.label;
        btn.addEventListener('click', () => {
            rankingFilterDifficulty = diff.key;
            showRankingScreen();
        });
        tabsContainer.appendChild(btn);
    });
}
function startIdleSwitcher() { stopIdleSwitcher(); idleSwitcherInterval = setInterval(() => { /* ... */ }, 10000); }
function stopIdleSwitcher() { clearInterval(idleSwitcherInterval); }
function addEventListeners() {
    document.querySelector('.app-container').addEventListener('click', e => { if (e.target.classList.contains('btn-back')) goBack(); if (e.target.classList.contains('btn-restart')) goHome(); });
    document.getElementById('btn-start-challenge').addEventListener('click', () => showScreen('screen-1'));
    document.getElementById('btn-register-player').addEventListener('click', registerPlayer);
    document.querySelectorAll('#screen-difficulty .btn').forEach(button => button.addEventListener('click', e => { currentDifficulty = e.currentTarget.dataset.difficulty; showScreen('screen-2'); }));
    document.getElementById('sector-grid').addEventListener('click', e => { const card = e.target.closest('.game-card'); if (card && card.dataset.sector) selectSector(card.dataset.sector); });
    document.getElementById('pain-point-grid').addEventListener('click', e => { const card = e.target.closest('.game-card'); if (card && card.dataset.pain) togglePainPoint(card, card.dataset.pain); });
    document.getElementById('genai-game-ui').addEventListener('click', e => { const item = e.target.closest('.genai-item'); if (item) handleGenAIGameClick(item); });
    document.getElementById('confirm-pain-btn').addEventListener('click', confirmPainPoints);
    document.getElementById('confirm-impact-btn').addEventListener('click', confirmImpactGame);
    document.getElementById('impact-continue-btn').addEventListener('click', continueToNextScreen);
    document.getElementById('genai-continue-btn').addEventListener('click', continueToNextScreen);

    // Event listeners para Juego 5 (NLP)
    document.querySelectorAll('#nlp-buttons button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            if (category) {
                handleNLPClassification(category);
            }
        });
    });
    document.getElementById('nlp-continue-btn').addEventListener('click', continueToNextScreen);
    document.getElementById('anomaly-continue-btn').addEventListener('click', continueToNextScreen);
    document.getElementById('data-continue-btn').addEventListener('click', continueToNextScreen);
    document.getElementById('gemini-idea-btn').addEventListener('click', generateGeminiIdeas);
    document.getElementById('btn-show-final-cta').addEventListener('click', showFinalCTAScreen);
    document.getElementById('gemini-email-btn').addEventListener('click', generateGeminiEmail);
    document.getElementById('gemini-tts-btn').addEventListener('click', generateGeminiTTS);
    document.getElementById('btn-show-ranking').addEventListener('click', showRankingScreen);
    document.getElementById('btn-go-home').addEventListener('click', goHome);
}

document.addEventListener('DOMContentLoaded', () => {
    loadRankingData(); // Cargar ranking guardado
    addEventListeners();
    showScreen('screen-0');
});
