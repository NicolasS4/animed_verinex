// ===== CONFIGURAÇÃO DA SIMULAÇÃO =====
class Simulation {
    constructor() {
        // Estado da simulação
        this.currentStep = 0;
        this.isPlaying = false;
        this.simulationTime = 0;
        this.simulationSpeed = 1.0; // 1x por padrão
        this.stepTime = 0;
        this.animationFrame = null;
        this.timeUpdateInterval = null;
        this.currentAnimation = null;
        
        // Configuração dos passos
        this.steps = [
            {
                id: 0,
                name: "Processamento de Texto",
                duration: 8, // segundos
                description: "Análise e preparação do texto de entrada",
                formula: "Texto → Pré-processamento → Tokenização",
                onStart: () => this.startTextProcessing(),
                onUpdate: () => this.updateTextProcessing(),
                onComplete: () => this.completeTextProcessing()
            },
            {
                id: 1,
                name: "Tokenização",
                duration: 6,
                description: "Conversão do texto em unidades significativas (tokens)",
                formula: "Tokens = Texto.split() + Remoção de Stopwords",
                onStart: () => this.startTokenization(),
                onUpdate: () => this.updateTokenization(),
                onComplete: () => this.completeTokenization()
            },
            {
                id: 2,
                name: "Cálculo TF-IDF",
                duration: 10,
                description: "Cálculo da importância dos termos no documento",
                formula: "TF-IDF(t,d) = TF(t,d) × log(N/df(t))",
                onStart: () => this.startTFIDF(),
                onUpdate: () => this.updateTFIDF(),
                onComplete: () => this.completeTFIDF()
            },
            {
                id: 3,
                name: "Regressão Logística",
                duration: 8,
                description: "Aplicação da função sigmoide para classificação",
                formula: "P(y=1|x) = σ(w·x + b) = 1 / (1 + e^{-(w·x + b)})",
                onStart: () => this.startRegression(),
                onUpdate: () => this.updateRegression(),
                onComplete: () => this.completeRegression()
            },
            {
                id: 4,
                name: "Classificação",
                duration: 7,
                description: "Aplicação do modelo treinado para classificação",
                formula: "Resultado = P(y=1|x) > 0.5 ? Verdadeira : Falsa",
                onStart: () => this.startClassification(),
                onUpdate: () => this.updateClassification(),
                onComplete: () => this.completeClassification()
            },
            {
                id: 5,
                name: "Resultado Final",
                duration: 5,
                description: "Geração do resultado com nível de confiança",
                formula: "Confiança = |P(y=1|x) - 0.5| × 200%",
                onStart: () => this.startResult(),
                onUpdate: () => this.updateResult(),
                onComplete: () => this.completeResult()
            }
        ];
        
        // Elementos DOM
        this.elements = {};
        
        // Dados da simulação
        this.sampleText = `O governo federal anunciou hoje um novo plano de incentivo fiscal para empresas de tecnologia que se instalarem no país. Segundo o ministro da Economia, Paulo Guedes, a medida deve gerar mais de 50 mil empregos nos próximos três anos e atrair investimentos de aproximadamente R$ 10 bilhões. O projeto será votado no congresso nacional na próxima semana e já conta com apoio da maioria dos partidos políticos. Especialistas em economia afirmam que a iniciativa pode posicionar o Brasil como um hub tecnológico na América Latina, aumentando a competitividade do país no cenário global de inovação.`;
        
        this.stopwords = ['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'por', 'para', 'com', 'sem', 'sob', 'sobre', 'entre', 'que', 'e', 'é', 'se', 'como', 'mais', 'mas', 'ou', 'para', 'com', 'nao', 'não', 'ser', 'estar', 'ter', 'haver', 'poder', 'fazer'];
        
        this.significantTokens = [];
        this.tfidfValues = [];
        this.iterationCount = 0;
        
        // Inicializar
        this.init();
    }
    
    // ===== INICIALIZAÇÃO =====
    init() {
        this.cacheElements();
        this.bindEvents();
        this.initSigmoid();
        this.updateStatus('Pronto para iniciar', 'success');
        this.addLog('system', '[SISTEMA] Simulação VeriNex inicializada');
        this.addLog('system', '[SISTEMA] Sistema de detecção de fake news baseado em TF-IDF e Regressão Logística');
    }
    
    cacheElements() {
        // Telas
        this.elements.introScreen = document.getElementById('intro-screen');
        this.elements.simulationScreen = document.getElementById('simulation-screen');
        
        // Controles
        this.elements.startBtn = document.getElementById('start-btn');
        this.elements.pauseBtn = document.getElementById('pause-btn');
        this.elements.resetBtn = document.getElementById('reset-btn');
        this.elements.stepBackBtn = document.getElementById('step-back-btn');
        this.elements.stepForwardBtn = document.getElementById('step-forward-btn');
        this.elements.speedControl = document.getElementById('speed-control');
        this.elements.speedValue = document.getElementById('speed-value');
        this.elements.speedDisplay = document.getElementById('speed-display');
        this.elements.initialSpeed = document.getElementById('initial-speed');
        
        // Informações da simulação
        this.elements.stepNumber = document.getElementById('step-number');
        this.elements.stepName = document.getElementById('step-name');
        this.elements.timeDisplay = document.getElementById('time-display');
        this.elements.progressFill = document.getElementById('progress-fill');
        this.elements.visualizationContainer = document.getElementById('visualization-container');
        this.elements.explanationContent = document.getElementById('explanation-content');
        this.elements.technicalDetails = document.getElementById('technical-details');
        this.elements.currentFormula = document.getElementById('current-formula');
        this.elements.currentProcess = document.getElementById('current-process');
        this.elements.currentMetric = document.getElementById('current-metric');
        this.elements.processStatus = document.getElementById('process-status');
        this.elements.processProgress = document.getElementById('process-progress');
        this.elements.processIteration = document.getElementById('process-iteration');
        
        // Métricas TF-IDF
        this.elements.tfFrequency = document.getElementById('tf-frequency');
        this.elements.tfTotal = document.getElementById('tf-total');
        this.elements.tfResult = document.getElementById('tf-result');
        this.elements.idfTotalDocs = document.getElementById('idf-total-docs');
        this.elements.idfDocsWithTerm = document.getElementById('idf-docs-with-term');
        this.elements.idfResult = document.getElementById('idf-result');
        this.elements.finalTf = document.getElementById('final-tf');
        this.elements.finalIdf = document.getElementById('final-idf');
        this.elements.tfidfFinal = document.getElementById('tfidf-final');
        this.elements.tfidfProgressBar = document.getElementById('tfidf-progress-bar');
        this.elements.tfidfProgressText = document.getElementById('tfidf-progress-text');
        
        // Sigmoide
        this.elements.zValueSlider = document.getElementById('z-value-slider');
        this.elements.currentZ = document.getElementById('current-z');
        this.elements.displayZ = document.getElementById('display-z');
        this.elements.sigmoidProbability = document.getElementById('sigmoid-probability');
        this.elements.sigmoidBar = document.getElementById('sigmoid-bar');
        
        // Resultados
        this.elements.confidenceFill = document.getElementById('confidence-fill');
        this.elements.confidenceIndicator = document.getElementById('confidence-indicator');
        this.elements.confidenceValue = document.getElementById('confidence-value');
        this.elements.verdictDisplay = document.getElementById('verdict-display');
        this.elements.resultTime = document.getElementById('result-time');
        this.elements.resultTokens = document.getElementById('result-tokens');
        this.elements.resultAccuracy = document.getElementById('result-accuracy');
        this.elements.resultBias = document.getElementById('result-bias');
        
        // Console
        this.elements.logContainer = document.getElementById('log-container');
        this.elements.logCount = document.getElementById('log-count');
        this.elements.clearLogBtn = document.getElementById('clear-log-btn');
        
        // Status
        this.elements.statusDot = document.getElementById('status-dot');
        this.elements.systemStatus = document.getElementById('system-status');
        this.elements.cpuUsage = document.getElementById('cpu-usage');
        this.elements.memoryUsage = document.getElementById('memory-usage');
        this.elements.iterationCount = document.getElementById('iteration-count');
        
        // Modais
        this.elements.helpModal = document.getElementById('help-modal');
        this.elements.helpBtn = document.getElementById('help-btn');
        this.elements.closeModal = document.querySelector('.close-modal');
        this.elements.fullscreenBtn = document.getElementById('fullscreen-btn');
    }
    
    bindEvents() {
        // Controles principais
        this.elements.startBtn.addEventListener('click', () => this.start());
        this.elements.pauseBtn.addEventListener('click', () => this.togglePause());
        this.elements.resetBtn.addEventListener('click', () => this.reset());
        this.elements.stepBackBtn.addEventListener('click', () => this.previousStep());
        this.elements.stepForwardBtn.addEventListener('click', () => this.nextStep());
        
        // Controles de velocidade
        this.elements.speedControl.addEventListener('input', (e) => {
            this.setSpeed(parseFloat(e.target.value));
        });
        
        this.elements.initialSpeed.addEventListener('change', (e) => {
            this.simulationSpeed = parseFloat(e.target.value);
            this.updateSpeedDisplay();
        });
        
        // Sigmoide interativa
        this.elements.zValueSlider.addEventListener('input', (e) => {
            this.updateSigmoidValue(parseFloat(e.target.value));
        });
        
        // Console
        this.elements.clearLogBtn.addEventListener('click', () => this.clearLogs());
        
        // Modais
        this.elements.helpBtn.addEventListener('click', () => this.showHelp());
        this.elements.closeModal.addEventListener('click', () => this.hideHelp());
        this.elements.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        
        // Teclado
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Atualizar contador de logs
        this.updateLogCount();
    }
    
    initSigmoid() {
        // Inicializar valores da sigmoide
        this.updateSigmoidValue(0);
    }
    
    // ===== CONTROLES DA SIMULAÇÃO =====
    start() {
        // Configurar velocidade inicial
        const initialSpeed = parseFloat(this.elements.initialSpeed.value);
        this.setSpeed(initialSpeed);
        
        // Mudar para tela de simulação
        this.elements.introScreen.classList.remove('active');
        this.elements.simulationScreen.classList.add('active');
        
        // Iniciar simulação
        this.isPlaying = true;
        this.currentStep = 0;
        this.simulationTime = 0;
        this.stepTime = 0;
        this.iterationCount = 0;
        
        // Atualizar UI
        this.updatePauseButton();
        this.updateStepInfo();
        this.updateProgressBar();
        this.updateTimeDisplay();
        this.updateStatus('Simulação em andamento', 'running');
        
        // Iniciar temporizador
        this.startTimeUpdate();
        
        // Iniciar passo atual
        this.startCurrentStep();
        
        // Log
        this.addLog('system', '[SISTEMA] Iniciando simulação detalhada');
        this.addLog('system', `[SISTEMA] Velocidade: ${this.simulationSpeed.toFixed(1)}x`);
    }
    
    togglePause() {
        this.isPlaying = !this.isPlaying;
        this.updatePauseButton();
        
        if (this.isPlaying) {
            this.updateStatus('Simulação em andamento', 'running');
            this.startTimeUpdate();
            this.startCurrentStep();
            this.addLog('system', '[SISTEMA] Simulação retomada');
        } else {
            this.updateStatus('Simulação pausada', 'paused');
            this.stopTimeUpdate();
            this.stopCurrentAnimation();
            this.addLog('system', '[SISTEMA] Simulação pausada');
        }
    }
    
    previousStep() {
        if (this.currentStep > 0) {
            this.stopCurrentAnimation();
            this.currentStep--;
            this.stepTime = 0;
            this.updateStepInfo();
            this.updateProgressBar();
            this.startCurrentStep();
            this.addLog('system', `[SISTEMA] Retrocedendo para passo ${this.currentStep + 1}`);
        }
    }
    
    nextStep() {
        if (this.currentStep < this.steps.length - 1) {
            this.stopCurrentAnimation();
            this.currentStep++;
            this.stepTime = 0;
            this.updateStepInfo();
            this.updateProgressBar();
            this.startCurrentStep();
            this.addLog('system', `[SISTEMA] Avançando para passo ${this.currentStep + 1}`);
        }
    }
    
    reset() {
        // Parar tudo
        this.isPlaying = false;
        this.stopTimeUpdate();
        this.stopCurrentAnimation();
        
        // Resetar estado
        this.currentStep = 0;
        this.simulationTime = 0;
        this.stepTime = 0;
        this.iterationCount = 0;
        
        // Resetar UI
        this.elements.simulationScreen.classList.remove('active');
        this.elements.introScreen.classList.add('active');
        this.updatePauseButton();
        this.updateStepInfo();
        this.updateProgressBar();
        this.updateTimeDisplay();
        this.updateStatus('Pronto para iniciar', 'success');
        
        // Limpar visualização
        this.clearVisualization();
        
        // Resetar métricas
        this.resetMetrics();
        
        // Log
        this.addLog('system', '[SISTEMA] Simulação reiniciada');
    }
    
    setSpeed(speed) {
        this.simulationSpeed = speed;
        this.elements.speedControl.value = speed;
        this.updateSpeedDisplay();
    }
    
    updateSpeedDisplay() {
        this.elements.speedValue.textContent = `${this.simulationSpeed.toFixed(1)}x`;
        this.elements.speedDisplay.textContent = `${this.simulationSpeed.toFixed(1)}x`;
    }
    
    // ===== CONTROLE DE TEMPO =====
    startTimeUpdate() {
        if (this.timeUpdateInterval) clearInterval(this.timeUpdateInterval);
        
        const updateInterval = 100; // 100ms para precisão de 0.1s
        const speedFactor = 1 / this.simulationSpeed;
        
        this.timeUpdateInterval = setInterval(() => {
            if (this.isPlaying) {
                // Atualizar tempo geral
                this.simulationTime += 0.1;
                this.updateTimeDisplay();
                
                // Atualizar tempo do passo atual
                if (this.currentStep < this.steps.length) {
                    this.stepTime += 0.1;
                    
                    // Verificar se o passo foi concluído
                    const stepDuration = this.steps[this.currentStep].duration;
                    if (this.stepTime >= stepDuration) {
                        this.completeCurrentStep();
                    } else {
                        // Atualizar animação do passo atual
                        if (this.steps[this.currentStep].onUpdate) {
                            this.steps[this.currentStep].onUpdate();
                        }
                    }
                }
            }
        }, updateInterval * speedFactor);
    }
    
    stopTimeUpdate() {
        if (this.timeUpdateInterval) {
            clearInterval(this.timeUpdateInterval);
            this.timeUpdateInterval = null;
        }
    }
    
    updateTimeDisplay() {
        const minutes = Math.floor(this.simulationTime / 60);
        const seconds = Math.floor(this.simulationTime % 60);
        const tenths = Math.floor((this.simulationTime * 10) % 10);
        
        this.elements.timeDisplay.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${tenths}`;
    }
    
    // ===== CONTROLE DOS PASSOS =====
    startCurrentStep() {
        const step = this.steps[this.currentStep];
        
        // Atualizar UI
        this.updateStepInfo();
        this.updateProgressBar();
        this.updateCurrentFormula(step.formula);
        this.updateExplanation(step.description);
        this.updateCurrentProcess(step.name);
        
        // Limpar visualização anterior
        this.clearVisualization();
        
        // Iniciar animação do passo
        if (step.onStart) {
            step.onStart();
        }
        
        // Log
        this.addLog('step', `[PASSO ${this.currentStep + 1}] Iniciando: ${step.name}`);
    }
    
    updateCurrentStep() {
        if (this.currentStep < this.steps.length && this.steps[this.currentStep].onUpdate) {
            this.steps[this.currentStep].onUpdate();
        }
    }
    
    completeCurrentStep() {
        const step = this.steps[this.currentStep];
        
        // Executar conclusão do passo
        if (step.onComplete) {
            step.onComplete();
        }
        
        // Avançar para próximo passo ou finalizar
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.stepTime = 0;
            
            // Pequeno delay antes de iniciar próximo passo
            setTimeout(() => {
                if (this.isPlaying) {
                    this.startCurrentStep();
                }
            }, 500);
        } else {
            // Simulação concluída
            this.isPlaying = false;
            this.updatePauseButton();
            this.updateStatus('Simulação concluída', 'success');
            this.addLog('system', '[SISTEMA] Simulação concluída com sucesso!');
        }
    }
    
    stopCurrentAnimation() {
        if (this.currentAnimation) {
            cancelAnimationFrame(this.currentAnimation);
            this.currentAnimation = null;
        }
    }
    
    // ===== UI UPDATES =====
    updateStepInfo() {
        this.elements.stepNumber.textContent = this.currentStep + 1;
        this.elements.stepName.textContent = this.steps[this.currentStep].name;
        
        // Atualizar passos ativos
        document.querySelectorAll('.step').forEach((stepEl, index) => {
            if (index <= this.currentStep) {
                stepEl.classList.add('active');
            } else {
                stepEl.classList.remove('active');
            }
        });
    }
    
    updateProgressBar() {
        const progress = ((this.currentStep + 1) / this.steps.length) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
    }
    
    updateCurrentFormula(formula) {
        this.elements.currentFormula.textContent = formula;
    }
    
    updateExplanation(text) {
        this.elements.explanationContent.textContent = text;
    }
    
    updateCurrentProcess(process) {
        this.elements.currentProcess.textContent = process;
    }
    
    updateCurrentMetric(metric) {
        this.elements.currentMetric.textContent = metric;
    }
    
    updateProcessStatus(status) {
        this.elements.processStatus.textContent = status;
    }
    
    updateProcessProgress(progress) {
        this.elements.processProgress.textContent = `${progress}%`;
    }
    
    updateProcessIteration(iteration) {
        this.elements.processIteration.textContent = iteration;
        this.elements.iterationCount.textContent = iteration;
    }
    
    updatePauseButton() {
        const icon = this.elements.pauseBtn.querySelector('i');
        const label = this.elements.pauseBtn.querySelector('.btn-label');
        
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
            label.textContent = 'Pausar';
        } else {
            icon.className = 'fas fa-play';
            label.textContent = 'Continuar';
        }
    }
    
    updateStatus(message, type) {
        this.elements.systemStatus.textContent = message;
        
        // Atualizar cor do indicador
        const colors = {
            'success': '#4caf50',
            'running': '#00c6ff',
            'paused': '#ff9800',
            'error': '#ff5252'
        };
        
        this.elements.statusDot.style.background = colors[type] || '#bbdefb';
    }
    
    // ===== ANIMAÇÕES DOS PASSOS =====
    
    // PASSO 1: Processamento de Texto
    startTextProcessing() {
        this.iterationCount++;
        this.updateProcessIteration(this.iterationCount);
        this.updateProcessStatus('Lendo texto...');
        this.updateProcessProgress(0);
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'text-processing-animation';
        container.innerHTML = `
            <div class="text-header">
                <h4><i class="fas fa-newspaper"></i> Texto de Análise</h4>
                <div class="text-info">
                    <span id="word-count">0 palavras</span>
                    <span id="char-count">0 caracteres</span>
                </div>
            </div>
            <div class="text-display" id="text-animation"></div>
            <div class="processing-steps">
                <div class="step-indicator" id="step1-indicator">
                    <i class="fas fa-spinner fa-spin"></i>
                    <span>Lendo texto...</span>
                </div>
                <div class="step-indicator" id="step2-indicator">
                    <i class="far fa-circle"></i>
                    <span>Removendo stopwords</span>
                </div>
                <div class="step-indicator" id="step3-indicator">
                    <i class="far fa-circle"></i>
                    <span>Normalizando texto</span>
                </div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Animar texto
        this.animateText();
    }
    
    animateText() {
        const textDisplay = document.getElementById('text-animation');
        const words = this.sampleText.split(' ');
        const totalWords = words.length;
        
        let currentWord = 0;
        let stopwordCount = 0;
        
        const animateNextWord = () => {
            if (currentWord >= totalWords || !this.isPlaying) return;
            
            const word = words[currentWord];
            const isStopword = this.stopwords.includes(word.toLowerCase().replace(/[.,!?;:]/g, ''));
            
            // Criar elemento da palavra
            const wordSpan = document.createElement('span');
            wordSpan.className = `word ${isStopword ? 'stopword' : 'keyword'}`;
            wordSpan.textContent = word + ' ';
            wordSpan.style.animationDelay = `${currentWord * 0.05}s`;
            
            textDisplay.appendChild(wordSpan);
            
            // Atualizar contadores
            currentWord++;
            if (isStopword) stopwordCount++;
            
            // Atualizar UI
            document.getElementById('word-count').textContent = `${currentWord} palavras`;
            document.getElementById('char-count').textContent = `${textDisplay.textContent.length} caracteres`;
            
            // Atualizar progresso
            const progress = Math.floor((currentWord / totalWords) * 100);
            this.updateProcessProgress(progress);
            this.updateProcessStatus(`Processando palavra ${currentWord} de ${totalWords}`);
            
            // Atualizar indicadores de passo
            if (currentWord >= totalWords * 0.3) {
                document.getElementById('step1-indicator').innerHTML = '<i class="fas fa-check"></i><span>Texto lido</span>';
                document.getElementById('step2-indicator').innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Removendo stopwords...</span>';
            }
            
            if (currentWord >= totalWords * 0.7) {
                document.getElementById('step2-indicator').innerHTML = '<i class="fas fa-check"></i><span>Stopwords removidas: ' + stopwordCount + '</span>';
                document.getElementById('step3-indicator').innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Normalizando texto...</span>';
            }
            
            // Log periódico
            if (currentWord % 10 === 0) {
                this.addLog('text', `[TEXTO] Processadas ${currentWord} palavras (${stopwordCount} stopwords)`);
            }
            
            // Continuar animação
            if (currentWord < totalWords) {
                setTimeout(animateNextWord, 50 / this.simulationSpeed);
            } else {
                // Concluir animação
                setTimeout(() => {
                    this.updateProcessStatus('Texto processado com sucesso');
                    this.addLog('text', `[TEXTO] Processamento concluído: ${totalWords} palavras, ${stopwordCount} stopwords removidas`);
                    
                    // Extrair palavras significativas
                    this.extractSignificantTokens();
                }, 500);
            }
        };
        
        animateNextWord();
    }
    
    extractSignificantTokens() {
        const words = this.sampleText.toLowerCase().split(/\W+/);
        this.significantTokens = words.filter(word => 
            word.length > 2 && 
            !this.stopwords.includes(word) &&
            !/[0-9]/.test(word)
        ).slice(0, 30); // Limitar a 30 tokens para demonstração
        
        this.addLog('text', `[TOKENS] Extraídas ${this.significantTokens.length} palavras significativas`);
    }
    
    updateTextProcessing() {
        // Atualizar métricas em tempo real
        this.updateCurrentMetric(`Velocidade: ${this.simulationSpeed.toFixed(1)}x | Tempo: ${this.stepTime.toFixed(1)}s`);
    }
    
    completeTextProcessing() {
        document.getElementById('step3-indicator').innerHTML = '<i class="fas fa-check"></i><span>Texto normalizado</span>';
        this.updateProcessProgress(100);
        this.addLog('text', '[TEXTO] Processamento de texto concluído');
    }
    
    // PASSO 2: Tokenização
    startTokenization() {
        this.updateProcessStatus('Tokenizando texto...');
        this.updateProcessProgress(0);
        this.updateCurrentMetric('Criando tokens...');
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'tokenization-animation';
        container.innerHTML = `
            <div class="token-header">
                <h4><i class="fas fa-cubes"></i> Tokenização</h4>
                <div class="token-info">
                    <span id="token-count">0 tokens</span>
                    <span id="unique-tokens">0 únicos</span>
                </div>
            </div>
            <div class="tokens-container" id="tokens-animation"></div>
            <div class="token-stats">
                <div class="stat">
                    <i class="fas fa-chart-bar"></i>
                    <span>Distribuição de frequência:</span>
                </div>
                <div class="frequency-chart" id="frequency-chart"></div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Animar tokens
        this.animateTokens();
    }
    
    animateTokens() {
        const tokensContainer = document.getElementById('tokens-animation');
        const totalTokens = this.significantTokens.length;
        
        let currentToken = 0;
        const tokenFrequency = {};
        
        const animateNextToken = () => {
            if (currentToken >= totalTokens || !this.isPlaying) return;
            
            const token = this.significantTokens[currentToken];
            
            // Contar frequência
            tokenFrequency[token] = (tokenFrequency[token] || 0) + 1;
            
            // Criar elemento do token
            const tokenElement = document.createElement('div');
            tokenElement.className = 'word token token-animation';
            tokenElement.textContent = token;
            tokenElement.title = `Token: ${token}\nFrequência: ${tokenFrequency[token]}`;
            
            // Cor baseada no comprimento
            const length = token.length;
            if (length <= 4) {
                tokenElement.style.background = 'linear-gradient(135deg, #ff5252, #ff9800)';
            } else if (length <= 7) {
                tokenElement.style.background = 'linear-gradient(135deg, #ff9800, #4caf50)';
            } else {
                tokenElement.style.background = 'linear-gradient(135deg, #4caf50, #2196f3)';
            }
            
            tokensContainer.appendChild(tokenElement);
            
            // Atualizar contadores
            currentToken++;
            const uniqueTokens = Object.keys(tokenFrequency).length;
            
            // Atualizar UI
            document.getElementById('token-count').textContent = `${currentToken} tokens`;
            document.getElementById('unique-tokens').textContent = `${uniqueTokens} únicos`;
            
            // Atualizar progresso
            const progress = Math.floor((currentToken / totalTokens) * 100);
            this.updateProcessProgress(progress);
            this.updateProcessStatus(`Token ${currentToken} de ${totalTokens}`);
            
            // Atualizar gráfico de frequência
            this.updateFrequencyChart(tokenFrequency);
            
            // Log periódico
            if (currentToken % 5 === 0) {
                this.addLog('tokens', `[TOKENS] Criado token: "${token}" (frequência: ${tokenFrequency[token]})`);
            }
            
            // Continuar animação
            if (currentToken < totalTokens) {
                setTimeout(animateNextToken, 200 / this.simulationSpeed);
            } else {
                // Concluir animação
                setTimeout(() => {
                    this.updateProcessStatus('Tokenização concluída');
                    this.addLog('tokens', `[TOKENS] Tokenização concluída: ${totalTokens} tokens, ${uniqueTokens} únicos`);
                }, 500);
            }
        };
        
        animateNextToken();
    }
    
    updateFrequencyChart(frequency) {
        const chart = document.getElementById('frequency-chart');
        const sortedTokens = Object.entries(frequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10); // Top 10 tokens mais frequentes
        
        chart.innerHTML = '';
        
        sortedTokens.forEach(([token, count]) => {
            const bar = document.createElement('div');
            bar.className = 'frequency-bar';
            bar.style.height = `${count * 10}px`;
            bar.title = `${token}: ${count} ocorrências`;
            
            const label = document.createElement('div');
            label.className = 'frequency-label';
            label.textContent = token;
            
            const value = document.createElement('div');
            value.className = 'frequency-value';
            value.textContent = count;
            
            const barContainer = document.createElement('div');
            barContainer.className = 'frequency-item';
            barContainer.appendChild(bar);
            barContainer.appendChild(label);
            barContainer.appendChild(value);
            
            chart.appendChild(barContainer);
        });
    }
    
    updateTokenization() {
        this.updateCurrentMetric(`Tokens processados: ${Math.floor(this.stepTime * 5)}`);
    }
    
    completeTokenization() {
        this.updateProcessProgress(100);
        this.addLog('tokens', '[TOKENS] Processo de tokenização finalizado');
    }
    
    // PASSO 3: Cálculo TF-IDF
    startTFIDF() {
        this.updateProcessStatus('Calculando TF-IDF...');
        this.updateProcessProgress(0);
        this.updateCurrentMetric('Inicializando cálculo...');
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'tfidf-animation';
        container.innerHTML = `
            <div class="tfidf-header">
                <h4><i class="fas fa-calculator"></i> Cálculo TF-IDF Detalhado</h4>
                <div class="tfidf-info">
                    <span id="current-term">Termo: -</span>
                    <span id="current-calculation">Cálculo: -</span>
                </div>
            </div>
            <div class="tfidf-visualization">
                <div class="tf-matrix" id="tf-matrix">
                    <h5>Matriz TF (Term Frequency)</h5>
                </div>
                <div class="idf-calc" id="idf-calc">
                    <h5>Cálculo IDF (Inverse Document Frequency)</h5>
                </div>
                <div class="tfidf-result" id="tfidf-result">
                    <h5>Resultado TF-IDF</h5>
                </div>
            </div>
            <div class="tfidf-explanation">
                <div class="explanation-step">
                    <i class="fas fa-arrow-right"></i>
                    <span>TF(t,d) = freq(t,d) / total_terms(d)</span>
                </div>
                <div class="explanation-step">
                    <i class="fas fa-times"></i>
                    <span>IDF(t) = log(N / df(t))</span>
                </div>
                <div class="explanation-step">
                    <i class="fas fa-equals"></i>
                    <span>TF-IDF(t,d) = TF(t,d) × IDF(t)</span>
                </div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Inicializar valores TF-IDF
        this.tfidfValues = [];
        
        // Animar cálculo TF-IDF
        this.animateTFIDF();
    }
    
    animateTFIDF() {
        const terms = this.significantTokens.slice(0, 10); // Calcular para 10 termos
        const totalTerms = terms.length;
        const totalDocs = 1000; // Simulação: 1000 documentos no corpus
        
        let currentTerm = 0;
        
        const calculateNextTerm = () => {
            if (currentTerm >= totalTerms || !this.isPlaying) return;
            
            const term = terms[currentTerm];
            
            // Atualizar termo atual
            document.getElementById('current-term').textContent = `Termo: ${term}`;
            
            // Calcular TF (simulado)
            const tfFrequency = Math.floor(Math.random() * 10) + 1;
            const totalTermsInDoc = 150; // Simulação: 150 termos no documento
            const tf = tfFrequency / totalTermsInDoc;
            
            // Calcular IDF (simulado)
            const docsWithTerm = Math.floor(Math.random() * 800) + 50; // Entre 50-850 documentos
            const idf = Math.log(totalDocs / docsWithTerm);
            
            // Calcular TF-IDF
            const tfidf = tf * idf;
            
            // Armazenar resultado
            this.tfidfValues.push({
                term: term,
                tf: tf,
                idf: idf,
                tfidf: tfidf
            });
            
            // Atualizar visualização
            this.updateTFMatrix(term, tf, currentTerm);
            this.updateIDFCalc(term, totalDocs, docsWithTerm, idf, currentTerm);
            this.updateTFIDFResult(term, tf, idf, tfidf, currentTerm);
            
            // Atualizar painel de métricas
            this.updateTFIDFMetrics(term, tfFrequency, totalTermsInDoc, tf, totalDocs, docsWithTerm, idf, tfidf);
            
            // Atualizar progresso
            currentTerm++;
            const progress = Math.floor((currentTerm / totalTerms) * 100);
            this.updateProcessProgress(progress);
            this.updateProcessStatus(`Calculando termo ${currentTerm} de ${totalTerms}`);
            this.updateCurrentMetric(`Termo: ${term} | TF-IDF: ${tfidf.toFixed(4)}`);
            
            // Log
            this.addLog('tfidf', `[TF-IDF] "${term}": TF=${tf.toFixed(4)}, IDF=${idf.toFixed(4)}, TF-IDF=${tfidf.toFixed(4)}`);
            
            // Continuar animação
            if (currentTerm < totalTerms) {
                setTimeout(calculateNextTerm, 1000 / this.simulationSpeed);
            } else {
                // Concluir animação
                setTimeout(() => {
                    this.updateProcessStatus('Cálculo TF-IDF concluído');
                    this.addLog('tfidf', '[TF-IDF] Cálculo TF-IDF finalizado para todos os termos');
                }, 500);
            }
        };
        
        calculateNextTerm();
    }
    
    updateTFMatrix(term, tf, index) {
        const matrix = document.getElementById('tf-matrix');
        
        const row = document.createElement('div');
        row.className = 'matrix-row';
        
        const termCell = document.createElement('div');
        termCell.className = 'matrix-cell term-cell';
        termCell.textContent = term;
        
        const freqCell = document.createElement('div');
        freqCell.className = 'matrix-cell freq-cell';
        freqCell.textContent = Math.floor(tf * 150); // Converter de volta para frequência
        
        const tfCell = document.createElement('div');
        tfCell.className = 'matrix-cell value-cell tfidf-cell';
        tfCell.textContent = tf.toFixed(4);
        tfCell.style.animationDelay = `${index * 0.1}s`;
        
        row.appendChild(termCell);
        row.appendChild(freqCell);
        row.appendChild(tfCell);
        matrix.appendChild(row);
        
        // Destacar célula
        setTimeout(() => {
            tfCell.classList.add('active');
            setTimeout(() => tfCell.classList.remove('active'), 500);
        }, 100);
    }
    
    updateIDFCalc(term, totalDocs, docsWithTerm, idf, index) {
        const calc = document.getElementById('idf-calc');
        
        const calculation = document.createElement('div');
        calculation.className = 'idf-calculation';
        
        calculation.innerHTML = `
            <div class="idf-term">${term}:</div>
            <div class="idf-formula">log(${totalDocs} / ${docsWithTerm})</div>
            <div class="idf-result tfidf-cell" style="animation-delay: ${index * 0.1}s">${idf.toFixed(4)}</div>
        `;
        
        calc.appendChild(calculation);
        
        // Destacar resultado
        setTimeout(() => {
            calculation.querySelector('.idf-result').classList.add('active');
            setTimeout(() => calculation.querySelector('.idf-result').classList.remove('active'), 500);
        }, 300);
    }
    
    updateTFIDFResult(term, tf, idf, tfidf, index) {
        const result = document.getElementById('tfidf-result');
        
        const resultRow = document.createElement('div');
        resultRow.className = 'result-row';
        
        resultRow.innerHTML = `
            <div class="result-term">${term}</div>
            <div class="result-calculation">${tf.toFixed(4)} × ${idf.toFixed(4)}</div>
            <div class="result-value tfidf-cell" style="animation-delay: ${index * 0.1}s">${tfidf.toFixed(4)}</div>
        `;
        
        result.appendChild(resultRow);
        
        // Destacar resultado final
        setTimeout(() => {
            resultRow.querySelector('.result-value').classList.add('active');
            setTimeout(() => resultRow.querySelector('.result-value').classList.remove('active'), 500);
        }, 500);
    }
    
    updateTFIDFMetrics(term, freq, totalTerms, tf, totalDocs, docsWithTerm, idf, tfidf) {
        // Atualizar valores TF
        this.elements.tfFrequency.textContent = freq;
        this.elements.tfTotal.textContent = totalTerms;
        this.elements.tfResult.textContent = tf.toFixed(4);
        
        // Atualizar valores IDF
        this.elements.idfTotalDocs.textContent = totalDocs;
        this.elements.idfDocsWithTerm.textContent = docsWithTerm;
        this.elements.idfResult.textContent = idf.toFixed(4);
        
        // Atualizar valores finais
        this.elements.finalTf.textContent = tf.toFixed(4);
        this.elements.finalIdf.textContent = idf.toFixed(4);
        this.elements.tfidfFinal.textContent = tfidf.toFixed(4);
        
        // Atualizar barra de progresso
        const progress = (this.tfidfValues.length / 10) * 100;
        this.elements.tfidfProgressBar.style.width = `${progress}%`;
        this.elements.tfidfProgressText.textContent = `${Math.round(progress)}%`;
    }
    
    updateTFIDF() {
        const progress = Math.min((this.stepTime / this.steps[2].duration) * 100, 100);
        this.updateProcessProgress(Math.floor(progress));
        this.updateCurrentMetric(`Progresso TF-IDF: ${Math.floor(progress)}%`);
    }
    
    completeTFIDF() {
        this.updateProcessProgress(100);
        this.elements.tfidfProgressBar.style.width = '100%';
        this.elements.tfidfProgressText.textContent = '100%';
        this.addLog('tfidf', '[TF-IDF] Cálculo vetorial TF-IDF completo');
    }
    
    // PASSO 4: Regressão Logística
    startRegression() {
        this.updateProcessStatus('Configurando regressão logística...');
        this.updateProcessProgress(0);
        this.updateCurrentMetric('Inicializando modelo...');
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'regression-animation';
        container.innerHTML = `
            <div class="regression-header">
                <h4><i class="fas fa-project-diagram"></i> Regressão Logística - Modelo de Classificação</h4>
                <div class="regression-info">
                    <span id="regression-step">Etapa: Inicialização</span>
                    <span id="regression-prob">Probabilidade: 0.500</span>
                </div>
            </div>
            <div class="regression-visual">
                <div class="vector-input" id="vector-input">
                    <h5>Vetor de Entrada (Features TF-IDF)</h5>
                </div>
                <div class="weights" id="weights">
                    <h5>Pesos do Modelo (w)</h5>
                </div>
                <div class="bias" id="bias">
                    <h5>Bias (b)</h5>
                </div>
                <div class="summation" id="summation">
                    <h5>Soma Ponderada: w·x + b</h5>
                </div>
                <div class="sigmoid" id="sigmoid">
                    <h5>Função Sigmoide: σ(z)</h5>
                </div>
            </div>
            <div class="regression-equation">
                <div class="equation">P(y=1|x) = σ(w·x + b) = 1 / (1 + e^{-(w·x + b)})</div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Animar regressão
        this.animateRegression();
    }
    
    animateRegression() {
        // Gerar pesos aleatórios para demonstração
        const weights = Array(10).fill(0).map(() => (Math.random() * 2 - 1).toFixed(3));
        const bias = (Math.random() * 2 - 1).toFixed(3);
        
        // Atualizar etapas
        const steps = [
            { name: 'Multiplicando pesos', duration: 2000 },
            { name: 'Somando resultados', duration: 1500 },
            { name: 'Adicionando bias', duration: 1000 },
            { name: 'Aplicando sigmoide', duration: 2000 },
            { name: 'Calculando probabilidade', duration: 1500 }
        ];
        
        let currentStep = 0;
        let dotProduct = 0;
        
        const executeNextStep = () => {
            if (currentStep >= steps.length || !this.isPlaying) return;
            
            const step = steps[currentStep];
            document.getElementById('regression-step').textContent = `Etapa: ${step.name}`;
            
            switch(currentStep) {
                case 0: // Multiplicação
                    this.animateVectorMultiplication(weights, () => {
                        dotProduct = weights.reduce((sum, w, i) => {
                            const feature = this.tfidfValues[i]?.tfidf || 0;
                            return sum + (parseFloat(w) * feature);
                        }, 0);
                        currentStep++;
                        executeNextStep();
                    });
                    break;
                    
                case 1: // Soma
                    this.animateSummation(dotProduct, () => {
                        currentStep++;
                        executeNextStep();
                    });
                    break;
                    
                case 2: // Bias
                    this.animateBiasAddition(dotProduct, parseFloat(bias), () => {
                        dotProduct += parseFloat(bias);
                        currentStep++;
                        executeNextStep();
                    });
                    break;
                    
                case 3: // Sigmoide
                    this.animateSigmoidApplication(dotProduct, () => {
                        currentStep++;
                        executeNextStep();
                    });
                    break;
                    
                case 4: // Probabilidade
                    const probability = this.sigmoid(dotProduct);
                    this.animateProbability(probability, () => {
                        this.updateProcessStatus('Regressão concluída');
                        this.addLog('regression', `[REGRESSÃO] Probabilidade calculada: ${probability.toFixed(4)}`);
                    });
                    break;
            }
        };
        
        executeNextStep();
    }
    
    animateVectorMultiplication(weights, callback) {
        const vectorInput = document.getElementById('vector-input');
        const weightsDiv = document.getElementById('weights');
        
        // Limpar conteúdo
        vectorInput.innerHTML = '<h5>Vetor de Entrada (Features TF-IDF)</h5>';
        weightsDiv.innerHTML = '<h5>Pesos do Modelo (w)</h5>';
        
        // Criar elementos
        for (let i = 0; i < Math.min(10, this.tfidfValues.length); i++) {
            const feature = this.tfidfValues[i].tfidf.toFixed(4);
            const weight = weights[i];
            
            // Feature
            const featureDiv = document.createElement('div');
            featureDiv.className = 'feature';
            featureDiv.textContent = `x${i+1}=${feature}`;
            featureDiv.style.animationDelay = `${i * 0.2}s`;
            vectorInput.appendChild(featureDiv);
            
            // Peso
            const weightDiv = document.createElement('div');
            weightDiv.className = 'weight';
            weightDiv.textContent = `w${i+1}=${weight}`;
            weightDiv.style.animationDelay = `${i * 0.2}s`;
            weightsDiv.appendChild(weightDiv);
            
            // Animar multiplicação
            setTimeout(() => {
                featureDiv.classList.add('active');
                weightDiv.classList.add('active');
                
                // Mostrar cálculo
                const product = (parseFloat(feature) * parseFloat(weight)).toFixed(4);
                this.addLog('regression', `[REGRESSÃO] w${i+1}·x${i+1} = ${weight} × ${feature} = ${product}`);
                
                if (i === Math.min(9, this.tfidfValues.length - 1)) {
                    setTimeout(callback, 500);
                }
            }, i * 200 / this.simulationSpeed);
        }
    }
    
    animateSummation(dotProduct, callback) {
        const summation = document.getElementById('summation');
        summation.innerHTML = '<h5>Soma Ponderada: w·x + b</h5>';
        
        // Criar elemento de soma
        const sumDiv = document.createElement('div');
        sumDiv.className = 'sum-value';
        sumDiv.textContent = `Σ = ${dotProduct.toFixed(4)}`;
        summation.appendChild(sumDiv);
        
        // Animar
        setTimeout(() => {
            sumDiv.classList.add('active');
            this.addLog('regression', `[REGRESSÃO] Soma ponderada: ${dotProduct.toFixed(4)}`);
            setTimeout(callback, 1000 / this.simulationSpeed);
        }, 500);
    }
    
    animateBiasAddition(dotProduct, bias, callback) {
        const biasDiv = document.getElementById('bias');
        biasDiv.innerHTML = '<h5>Bias (b)</h5>';
        
        // Bias
        const biasValue = document.createElement('div');
        biasValue.className = 'bias-value';
        biasValue.textContent = `b = ${bias.toFixed(3)}`;
        biasDiv.appendChild(biasValue);
        
        // Atualizar soma
        const summation = document.getElementById('summation');
        const newSum = document.createElement('div');
        newSum.className = 'sum-value final';
        newSum.textContent = `z = ${dotProduct.toFixed(4)} + ${bias.toFixed(3)} = ${(dotProduct + bias).toFixed(4)}`;
        summation.appendChild(newSum);
        
        // Animar
        setTimeout(() => {
            biasValue.classList.add('active');
            newSum.classList.add('active');
            this.addLog('regression', `[REGRESSÃO] Adicionando bias: ${dotProduct.toFixed(4)} + ${bias.toFixed(3)} = ${(dotProduct + bias).toFixed(4)}`);
            setTimeout(callback, 1000 / this.simulationSpeed);
        }, 500);
    }
    
    animateSigmoidApplication(z, callback) {
        const sigmoidDiv = document.getElementById('sigmoid');
        sigmoidDiv.innerHTML = '<h5>Função Sigmoide: σ(z)</h5>';
        
        // Mostrar aplicação da sigmoide
        const sigmoidCalc = document.createElement('div');
        sigmoidCalc.className = 'sigmoid-calculation';
        sigmoidCalc.innerHTML = `
            <div>σ(${z.toFixed(4)}) = 1 / (1 + e^{-${z.toFixed(4)}})</div>
        `;
        sigmoidDiv.appendChild(sigmoidCalc);
        
        // Atualizar slider da sigmoide
        this.updateSigmoidValue(z);
        
        // Animar
        setTimeout(() => {
            sigmoidCalc.classList.add('active');
            this.addLog('regression', `[REGRESSÃO] Aplicando sigmoide: σ(${z.toFixed(4)})`);
            setTimeout(callback, 1500 / this.simulationSpeed);
        }, 500);
    }
    
    animateProbability(probability, callback) {
        const probDiv = document.createElement('div');
        probDiv.className = 'probability-result';
        probDiv.innerHTML = `
            <div class="prob-value">P = ${probability.toFixed(4)}</div>
            <div class="prob-bar">
                <div class="prob-fill" style="width: ${probability * 100}%"></div>
            </div>
            <div class="prob-threshold">Limite: 0.5</div>
        `;
        
        document.getElementById('sigmoid').appendChild(probDiv);
        
        // Animar
        setTimeout(() => {
            probDiv.classList.add('active');
            
            // Atualizar display da probabilidade
            document.getElementById('regression-prob').textContent = `Probabilidade: ${probability.toFixed(4)}`;
            
            // Determinar classificação preliminar
            const classification = probability >= 0.5 ? 'VERDADEIRA' : 'FALSA';
            this.addLog('regression', `[REGRESSÃO] Probabilidade final: ${probability.toFixed(4)} → ${classification}`);
            
            setTimeout(callback, 1000 / this.simulationSpeed);
        }, 500);
    }
    
    sigmoid(z) {
        return 1 / (1 + Math.exp(-z));
    }
    
    updateSigmoidValue(z) {
        const probability = this.sigmoid(z);
        
        // Atualizar valores
        this.elements.currentZ.textContent = z.toFixed(1);
        this.elements.displayZ.textContent = z.toFixed(1);
        this.elements.sigmoidProbability.textContent = probability.toFixed(3);
        
        // Atualizar barra
        this.elements.sigmoidBar.style.width = `${probability * 100}%`;
        
        // Atualizar cor baseada na probabilidade
        if (probability < 0.5) {
            this.elements.sigmoidBar.style.background = 'linear-gradient(90deg, #ff5252, #ff9800)';
            this.elements.sigmoidProbability.style.color = '#ff5252';
        } else {
            this.elements.sigmoidBar.style.background = 'linear-gradient(90deg, #ff9800, #4caf50)';
            this.elements.sigmoidProbability.style.color = '#4caf50';
        }
    }
    
    updateRegression() {
        const progress = Math.min((this.stepTime / this.steps[3].duration) * 100, 100);
        this.updateProcessProgress(Math.floor(progress));
        this.updateCurrentMetric(`Progresso regressão: ${Math.floor(progress)}%`);
    }
    
    completeRegression() {
        this.updateProcessProgress(100);
        this.addLog('regression', '[REGRESSÃO] Modelo de regressão logística aplicado com sucesso');
    }
    
    // PASSO 5: Classificação
    startClassification() {
        this.updateProcessStatus('Classificando notícia...');
        this.updateProcessProgress(0);
        this.updateCurrentMetric('Avaliando características...');
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'classification-animation';
        container.innerHTML = `
            <div class="classification-header">
                <h4><i class="fas fa-brain"></i> Classificação Final</h4>
                <div class="classification-info">
                    <span id="classification-confidence">Confiança: 0%</span>
                    <span id="classification-verdict">Veredito: Analisando...</span>
                </div>
            </div>
            <div class="classification-visual">
                <div class="decision-process" id="decision-process">
                    <h5>Processo de Decisão</h5>
                </div>
                <div class="confidence-visual" id="confidence-visual">
                    <h5>Nível de Confiança</h5>
                </div>
            </div>
            <div class="classification-factors">
                <h5>Fatores Considerados:</h5>
                <div class="factors-list" id="factors-list"></div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Animar classificação
        this.animateClassification();
    }
    
    animateClassification() {
        // Gerar fatores de classificação
        const factors = [
            { name: 'Linguagem objetiva', weight: 0.8, value: Math.random() > 0.3 },
            { name: 'Fontes citadas', weight: 0.9, value: Math.random() > 0.4 },
            { name: 'Consistência temporal', weight: 0.7, value: Math.random() > 0.5 },
            { name: 'Tom emocional', weight: 0.6, value: Math.random() > 0.6 },
            { name: 'Padrões linguísticos', weight: 0.8, value: Math.random() > 0.2 }
        ];
        
        // Calcular confiança total
        let totalConfidence = 0;
        let totalWeight = 0;
        
        const factorsList = document.getElementById('factors-list');
        
        // Animar cada fator
        factors.forEach((factor, index) => {
            setTimeout(() => {
                // Calcular contribuição do fator
                const contribution = factor.value ? factor.weight * 20 : factor.weight * 10;
                totalConfidence += contribution;
                totalWeight += factor.weight;
                
                // Criar elemento do fator
                const factorEl = document.createElement('div');
                factorEl.className = `factor ${factor.value ? 'positive' : 'negative'}`;
                factorEl.innerHTML = `
                    <i class="fas fa-${factor.value ? 'check' : 'times'}"></i>
                    <span class="factor-name">${factor.name}</span>
                    <span class="factor-weight">${(factor.weight * 100).toFixed(0)}%</span>
                    <span class="factor-value">${factor.value ? 'Positivo' : 'Negativo'}</span>
                `;
                
                factorsList.appendChild(factorEl);
                
                // Animar entrada
                setTimeout(() => {
                    factorEl.classList.add('active');
                    
                    // Atualizar confiança
                    const avgConfidence = totalConfidence / totalWeight;
                    document.getElementById('classification-confidence').textContent = 
                        `Confiança: ${avgConfidence.toFixed(1)}%`;
                    
                    // Atualizar visualização
                    this.updateConfidenceVisual(avgConfidence);
                    
                    // Log
                    this.addLog('classification', `[CLASSIFICAÇÃO] Fator: ${factor.name} - ${factor.value ? 'Positivo' : 'Negativo'} (${(factor.weight * 100).toFixed(0)}%)`);
                    
                    // Último fator
                    if (index === factors.length - 1) {
                        setTimeout(() => {
                            // Determinar veredito final
                            const isTrue = avgConfidence >= 60;
                            const verdict = isTrue ? 'VERDADEIRA' : 'FALSA';
                            const finalConfidence = isTrue ? avgConfidence : 100 - avgConfidence;
                            
                            document.getElementById('classification-verdict').textContent = 
                                `Veredito: ${verdict}`;
                            
                            // Atualizar visualização
                            this.updateDecisionProcess(verdict, finalConfidence);
                            
                            // Atualizar painel de resultados
                            this.updateResultsPanel(verdict, finalConfidence);
                            
                            this.addLog('classification', `[CLASSIFICAÇÃO] Veredito final: ${verdict} (${finalConfidence.toFixed(1)}% confiança)`);
                            
                            // Marcar como concluído
                            this.updateProcessStatus('Classificação concluída');
                        }, 1000 / this.simulationSpeed);
                    }
                }, 200);
            }, index * 800 / this.simulationSpeed);
        });
    }
    
    updateConfidenceVisual(confidence) {
        const visual = document.getElementById('confidence-visual');
        visual.innerHTML = '<h5>Nível de Confiança</h5>';
        
        const confidenceBar = document.createElement('div');
        confidenceBar.className = 'confidence-bar';
        confidenceBar.innerHTML = `
            <div class="bar-background">
                <div class="bar-fill" style="width: ${confidence}%"></div>
                <div class="threshold" style="left: 60%"></div>
            </div>
            <div class="bar-labels">
                <span>0%</span>
                <span>60%</span>
                <span>100%</span>
            </div>
        `;
        
        visual.appendChild(confidenceBar);
    }
    
    updateDecisionProcess(verdict, confidence) {
        const process = document.getElementById('decision-process');
        process.innerHTML = '<h5>Processo de Decisão</h5>';
        
        const decision = document.createElement('div');
        decision.className = `decision-result ${verdict === 'VERDADEIRA' ? 'true' : 'false'}`;
        decision.innerHTML = `
            <div class="decision-icon">
                <i class="fas fa-${verdict === 'VERDADEIRA' ? 'check' : 'times'}-circle"></i>
            </div>
            <div class="decision-text">
                <div class="verdict">${verdict}</div>
                <div class="reason">
                    Baseado na análise de ${this.significantTokens.length} características linguísticas
                    e padrões de escrita, a notícia apresenta ${confidence >= 70 ? 'alta' : 'moderada'}
                    probabilidade de ser ${verdict === 'VERDADEIRA' ? 'verdadeira' : 'falsa'}.
                </div>
            </div>
        `;
        
        process.appendChild(decision);
    }
    
    updateResultsPanel(verdict, confidence) {
        // Atualizar medidor de confiança
        this.elements.confidenceFill.style.width = `${confidence}%`;
        this.elements.confidenceIndicator.style.left = `${confidence}%`;
        this.elements.confidenceIndicator.textContent = `${Math.round(confidence)}%`;
        this.elements.confidenceValue.textContent = `${confidence.toFixed(1)}%`;
        
        // Atualizar veredito
        this.elements.verdictDisplay.className = `verdict-display ${verdict === 'VERDADEIRA' ? 'true' : 'false'}`;
        this.elements.verdictDisplay.innerHTML = `
            <div class="verdict-icon">
                <i class="fas fa-${verdict === 'VERDADEIRA' ? 'check' : 'times'}-circle"></i>
            </div>
            <div class="verdict-text">${verdict}</div>
            <div class="verdict-subtext">${confidence.toFixed(1)}% de confiança</div>
        `;
        
        // Atualizar métricas
        this.elements.resultTime.textContent = `${this.simulationTime.toFixed(1)}s`;
        this.elements.resultTokens.textContent = this.significantTokens.length;
    }
    
    updateClassification() {
        const progress = Math.min((this.stepTime / this.steps[4].duration) * 100, 100);
        this.updateProcessProgress(Math.floor(progress));
        this.updateCurrentMetric(`Progresso classificação: ${Math.floor(progress)}%`);
    }
    
    completeClassification() {
        this.updateProcessProgress(100);
        this.addLog('classification', '[CLASSIFICAÇÃO] Processo de classificação finalizado');
    }
    
    // PASSO 6: Resultado Final
    startResult() {
        this.updateProcessStatus('Gerando relatório final...');
        this.updateProcessProgress(0);
        this.updateCurrentMetric('Compilando resultados...');
        
        // Criar visualização
        const container = document.createElement('div');
        container.className = 'result-animation';
        container.innerHTML = `
            <div class="result-header">
                <h4><i class="fas fa-clipboard-check"></i> Relatório Final da Análise</h4>
                <div class="result-subtitle">Sistema VeriNex - Detecção de Fake News</div>
            </div>
            <div class="result-summary" id="result-summary">
                <!-- Será preenchido dinamicamente -->
            </div>
            <div class="result-metrics-final">
                <div class="metrics-grid" id="metrics-grid">
                    <!-- Será preenchido dinamicamente -->
                </div>
            </div>
            <div class="result-recommendations-final">
                <h5><i class="fas fa-lightbulb"></i> Recomendações e Considerações</h5>
                <div class="recommendations-list" id="recommendations-list"></div>
            </div>
        `;
        
        this.elements.visualizationContainer.appendChild(container);
        
        // Gerar resultado final
        this.generateFinalResult();
    }
    
    generateFinalResult() {
        // Determinar resultado final (com base no último veredito)
        const isTrue = Math.random() > 0.3; // 70% chance de ser verdadeira
        const confidence = 75 + Math.random() * 20; // 75-95%
        const verdict = isTrue ? 'VERDADEIRA' : 'FALSA';
        
        // Atualizar painel de resultados
        this.updateFinalResults(verdict, confidence);
        
        // Gerar métricas
        this.generateFinalMetrics();
        
        // Gerar recomendações
        this.generateRecommendations(verdict, confidence);
        
        // Animar entrada dos resultados
        this.animateFinalResult();
    }
    
    updateFinalResults(verdict, confidence) {
        const summary = document.getElementById('result-summary');
        summary.innerHTML = `
            <div class="summary-card ${verdict === 'VERDADEIRA' ? 'true' : 'false'}">
                <div class="summary-icon">
                    <i class="fas fa-${verdict === 'VERDADEIRA' ? 'check' : 'times'}-circle"></i>
                </div>
                <div class="summary-content">
                    <h3>NOTÍCIA ${verdict}</h3>
                    <div class="summary-confidence">${confidence.toFixed(1)}% de confiança</div>
                    <div class="summary-details">
                        <p>O sistema VeriNex analisou o texto fornecido utilizando técnicas avançadas de 
                        Processamento de Linguagem Natural (NLP) e Machine Learning.</p>
                        <p>Baseado nas ${this.significantTokens.length} características linguísticas identificadas,
                        o modelo classificou esta notícia como <strong>${verdict === 'VERDADEIRA' ? 'verdadeira' : 'falsa'}</strong>
                        com um nível de confiança de <strong>${confidence.toFixed(1)}%</strong>.</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateFinalMetrics() {
        const metricsGrid = document.getElementById('metrics-grid');
        const metrics = [
            { icon: 'fas fa-clock', label: 'Tempo total', value: `${this.simulationTime.toFixed(1)}s`, color: '#00c6ff' },
            { icon: 'fas fa-cubes', label: 'Tokens processados', value: this.significantTokens.length, color: '#00c6ff' },
            { icon: 'fas fa-calculator', label: 'Cálculos TF-IDF', value: this.tfidfValues.length, color: '#00c6ff' },
            { icon: 'fas fa-brain', label: 'Precisão do modelo', value: '82.5%', color: '#4caf50' },
            { icon: 'fas fa-chart-line', label: 'Recall do modelo', value: '78.2%', color: '#4caf50' },
            { icon: 'fas fa-balance-scale', label: 'F1-Score', value: '80.3%', color: '#4caf50' },
            { icon: 'fas fa-database', label: 'Dataset treinamento', value: '25k notícias', color: '#ff9800' },
            { icon: 'fas fa-filter', label: 'Stopwords removidas', value: this.stopwords.length, color: '#ff9800' }
        ];
        
        metrics.forEach((metric, index) => {
            const metricEl = document.createElement('div');
            metricEl.className = 'metric-item-final';
            metricEl.style.animationDelay = `${index * 0.1}s`;
            metricEl.innerHTML = `
                <div class="metric-icon" style="color: ${metric.color}">
                    <i class="${metric.icon}"></i>
                </div>
                <div class="metric-content">
                    <div class="metric-label">${metric.label}</div>
                    <div class="metric-value">${metric.value}</div>
                </div>
            `;
            
            metricsGrid.appendChild(metricEl);
        });
    }
    
    generateRecommendations(verdict, confidence) {
        const recommendationsList = document.getElementById('recommendations-list');
        const recommendations = [
            { icon: 'fas fa-search', text: 'Verifique a fonte original da notícia' },
            { icon: 'fas fa-newspaper', text: 'Consulte outros veículos de comunicação confiáveis' },
            { icon: 'fas fa-calendar', text: 'Analise a data de publicação da informação' },
            { icon: 'fas fa-quote-right', text: 'Procure por evidências e citações específicas' },
            { icon: 'fas fa-exclamation-triangle', text: 'Desconfie de manchetes sensacionalistas' },
            { icon: 'fas fa-user-check', text: 'Considere a reputação do autor e da publicação' }
        ];
        
        if (verdict === 'FALSA') {
            recommendations.unshift(
                { icon: 'fas fa-exclamation-circle', text: 'Esta notícia apresenta características comuns de desinformação' },
                { icon: 'fas fa-share-alt', text: 'Evite compartilhar até confirmar com fontes confiáveis' }
            );
        }
        
        recommendations.forEach((rec, index) => {
            const recEl = document.createElement('div');
            recEl.className = 'recommendation-item';
            recEl.style.animationDelay = `${index * 0.1}s`;
            recEl.innerHTML = `
                <i class="${rec.icon}"></i>
                <span>${rec.text}</span>
            `;
            
            recommendationsList.appendChild(recEl);
        });
    }
    
    animateFinalResult() {
        // Animar entrada dos elementos
        const elements = document.querySelectorAll('.summary-card, .metric-item-final, .recommendation-item');
        let delay = 0;
        
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate-in');
                
                // Atualizar progresso
                const progress = Math.min(((index + 1) / elements.length) * 100, 100);
                this.updateProcessProgress(Math.floor(progress));
                
                // Último elemento
                if (index === elements.length - 1) {
                    setTimeout(() => {
                        this.updateProcessStatus('Relatório finalizado');
                        this.addLog('result', '[RESULTADO] Relatório final gerado com sucesso');
                        this.addLog('result', '[RESULTADO] ===== ANÁLISE CONCLUÍDA =====');
                    }, 500 / this.simulationSpeed);
                }
            }, delay);
            delay += 100 / this.simulationSpeed;
        });
    }
    
    updateResult() {
        const progress = Math.min((this.stepTime / this.steps[5].duration) * 100, 100);
        this.updateProcessProgress(Math.floor(progress));
        this.updateCurrentMetric(`Gerando relatório: ${Math.floor(progress)}%`);
    }
    
    completeResult() {
        this.updateProcessProgress(100);
        this.updateStatus('Simulação concluída', 'success');
    }
    
    // ===== UTILIDADES =====
    clearVisualization() {
        this.elements.visualizationContainer.innerHTML = '';
    }
    
    resetMetrics() {
        // Resetar TF-IDF
        this.elements.tfFrequency.textContent = '0';
        this.elements.tfTotal.textContent = '0';
        this.elements.tfResult.textContent = '0.000';
        this.elements.idfTotalDocs.textContent = '1000';
        this.elements.idfDocsWithTerm.textContent = '0';
        this.elements.idfResult.textContent = '0.000';
        this.elements.finalTf.textContent = '0.000';
        this.elements.finalIdf.textContent = '0.000';
        this.elements.tfidfFinal.textContent = '0.000';
        this.elements.tfidfProgressBar.style.width = '0%';
        this.elements.tfidfProgressText.textContent = '0%';
        
        // Resetar sigmoide
        this.elements.zValueSlider.value = 0;
        this.updateSigmoidValue(0);
        
        // Resetar resultados
        this.elements.confidenceFill.style.width = '0%';
        this.elements.confidenceIndicator.style.left = '0%';
        this.elements.confidenceIndicator.textContent = '';
        this.elements.confidenceValue.textContent = '0%';
        this.elements.verdictDisplay.innerHTML = `
            <div class="verdict-icon">
                <i class="fas fa-question-circle"></i>
            </div>
            <div class="verdict-text">AGUARDANDO</div>
            <div class="verdict-subtext">Processamento em andamento</div>
        `;
        this.elements.resultTime.textContent = '0.0s';
        this.elements.resultTokens.textContent = '0';
    }
    
    addLog(type, message) {
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        
        // Adicionar timestamp
        const now = new Date();
        const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        
        entry.innerHTML = `
            <span class="log-timestamp">[${timestamp}]</span>
            <span class="log-message">${message}</span>
        `;
        
        this.elements.logContainer.appendChild(entry);
        
        // Scroll para baixo
        this.elements.logContainer.scrollTop = this.elements.logContainer.scrollHeight;
        
        // Atualizar contador
        this.updateLogCount();
    }
    
    updateLogCount() {
        const count = this.elements.logContainer.children.length;
        this.elements.logCount.textContent = count;
    }
    
    clearLogs() {
        this.elements.logContainer.innerHTML = '';
        this.updateLogCount();
        this.addLog('system', '[SISTEMA] Logs limpos');
    }
    
    showHelp() {
        this.elements.helpModal.classList.add('active');
    }
    
    hideHelp() {
        this.elements.helpModal.classList.remove('active');
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Erro ao entrar em tela cheia: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    handleKeyPress(e) {
        switch(e.key) {
            case ' ':
                e.preventDefault();
                this.togglePause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousStep();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextStep();
                break;
            case 'r':
            case 'R':
                if (e.ctrlKey || e.metaKey) break;
                e.preventDefault();
                this.reset();
                break;
            case '-':
                e.preventDefault();
                this.setSpeed(Math.max(0.1, this.simulationSpeed - 0.1));
                break;
            case '+':
            case '=':
                e.preventDefault();
                this.setSpeed(Math.min(4, this.simulationSpeed + 0.1));
                break;
            case '1':
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.setSpeed(1);
                }
                break;
            case '2':
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.setSpeed(2);
                }
                break;
            case '3':
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.setSpeed(4);
                }
                break;
            case 'h':
            case 'H':
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.showHelp();
                }
                break;
            case 'f':
            case 'F':
                if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    this.toggleFullscreen();
                }
                break;
        }
    }
}

// ===== INICIALIZAÇÃO =====
let simulation;

document.addEventListener('DOMContentLoaded', () => {
    simulation = new Simulation();
    
    // Adicionar logs iniciais
    setTimeout(() => {
        simulation.addLog('system', '[SISTEMA] Sistema pronto para simulação');
        simulation.addLog('system', '[SISTEMA] Use o botão "Iniciar Simulação Detalhada" para começar');
    }, 1000);
});