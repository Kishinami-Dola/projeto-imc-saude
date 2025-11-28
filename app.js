// 1. GERENCIAMENTO DO BANCO DE DADOS (LOCALSTORAGE)
//--------------------------------------------------
const DEFAULT_USERS = {
    'aluno': { 
        pass: '123', name: 'Alexandre V. Santos (Exemplo)', profile: 'user', 
        start_weight: 82.0, start_imc: 26.77, height: 1.75, goal: 'perder',
        current_diet: 'Dieta Exemplo: Cortar açúcar.',
        current_workout: 'Treino Exemplo: Caminhada 30min.',
        messages: [] 
    },
    'dr': { pass: '456', name: 'Dr(a). Rickelmy Lucas', profile: 'doctor' }
};

function getDatabase() {
    const storedUsers = localStorage.getItem('healthAppDB');
    if (storedUsers) return JSON.parse(storedUsers);
    localStorage.setItem('healthAppDB', JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
}
//cadastro de novos usuarios, caso nao tenha 
function saveUserToDatabase(username, userData) {
    const currentDB = getDatabase();
    if (!currentDB[username] && userData.isNew) {
        delete userData.isNew;
        currentDB[username] = userData;
    } else {
        currentDB[username] = { ...currentDB[username], ...userData };
    }
    localStorage.setItem('healthAppDB', JSON.stringify(currentDB));
    return true;
}


// 2. CONTEÚDO RICO (DIETAS E TREINOS)
//------------------------------------
function gerarLinkReceita(nomePrato) {
    const query = nomePrato.replace(/ /g, '+');
    return `<a href="https://www.google.com/search?q=receita+${query}" target="_blank" style="text-decoration: none; color: #007BFF; font-size: 0.85em; margin-left: 5px;">(Ver Receita 🔍)</a>`;
}

function generateExerciseHTML(name, link) {
    return `<li style="margin-bottom: 8px;"><strong>${name}</strong> <a href="${link}" target="_blank" class="demo-link" style="color: #007BFF; font-size: 0.9em;">(Ver Demo ▶️)</a></li>`;
}

const DICAS_DIETA = {
    perder: `
        <div style="border-left: 4px solid #28A745; padding-left: 15px; background-color: #f9fff9; border-radius: 0 8px 8px 0;">
            <h3 style="color: #28A745; margin-top: 0;">🥗 Plano Alimentar: Perda de Peso</h3>
            <p style="color: #555; font-style: italic;">Foco: Déficit calórico, fibras e proteínas magras.</p>
            
            <ul style="list-style-type: none; padding: 0;">
                <li style="margin-bottom: 12px;">
                    <strong>☕ Café da Manhã:</strong><br>
                    Ovos mexidos com espinafre ou uma fatia de mamão com aveia.
                    ${gerarLinkReceita('ovos mexidos com espinafre fit')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🍽️ Almoço:</strong><br>
                    1/2 prato de salada verde, 1 filé de frango grelhado (150g) e 2 colheres de arroz integral.
                    ${gerarLinkReceita('frango grelhado com salada')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🍎 Lanche da Tarde:</strong><br>
                    1 Iogurte natural desnatado ou 1 maçã + 5 castanhas.
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>soup Jantar:</strong><br>
                    Sopa de legumes com frango ou crepioca leve.
                    ${gerarLinkReceita('sopa de legumes light')}
                </li>
            </ul>
            <p class="aviso" style="font-size: 0.8em;">💧 Meta de Água: 2.5 a 3 Litros por dia.</p>
        </div>
    `,
    
    ganhar: `
        <div style="border-left: 4px solid #007BFF; padding-left: 15px; background-color: #f0f8ff; border-radius: 0 8px 8px 0;">
            <h3 style="color: #007BFF; margin-top: 0;">💪 Plano Alimentar: Ganho de Massa</h3>
            <p style="color: #555; font-style: italic;">Foco: Superávit calórico de qualidade e alta proteína.</p>
            
            <ul style="list-style-type: none; padding: 0;">
                <li style="margin-bottom: 12px;">
                    <strong>☕ Café da Manhã:</strong><br>
                    Panqueca de banana com aveia, mel e 3 ovos cozidos.
                    ${gerarLinkReceita('panqueca de banana com aveia fit')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🍽️ Almoço:</strong><br>
                    Arroz, feijão, batata doce assada, bife de patinho ou peito de frango e brócolis.
                    ${gerarLinkReceita('receita batata doce assada')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🥪 Pré-Treino / Lanche:</strong><br>
                    Sanduíche natural de atum/frango ou vitamina de abacate com whey protein.
                    ${gerarLinkReceita('sanduiche natural de frango')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🥩 Jantar:</strong><br>
                    Omelete com queijo e tapioca ou macarrão integral com carne moída.
                </li>
            </ul>
            <p class="aviso" style="font-size: 0.8em;">⚡ Dica: Não pule refeições para manter o anabolismo.</p>
        </div>
    `,

    manter: `
        <div style="border-left: 4px solid #FF8C00; padding-left: 15px; background-color: #fff8f0; border-radius: 0 8px 8px 0;">
            <h3 style="color: #FF8C00; margin-top: 0;">⚖️ Plano Alimentar: Manutenção Saudável</h3>
            <p style="color: #555; font-style: italic;">Foco: Equilíbrio de nutrientes e variedade.</p>
            
            <ul style="list-style-type: none; padding: 0;">
                <li style="margin-bottom: 12px;">
                    <strong>☕ Café da Manhã:</strong><br>
                    Pão integral com queijo branco e café com leite ou suco verde.
                    ${gerarLinkReceita('suco verde detox')}
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🍽️ Almoço (Regra do Prato):</strong><br>
                    50% Vegetais variados, 25% Proteína (Carne/Ovo), 25% Carboidrato (Arroz/Batata).
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🍌 Lanche:</strong><br>
                    Salada de frutas ou barra de cereal (sem açúcar).
                </li>
                <li style="margin-bottom: 12px;">
                    <strong>🥗 Jantar:</strong><br>
                    Salada completa com atum ou Wrap de frango com vegetais.
                    ${gerarLinkReceita('wrap de frango fit')}
                </li>
            </ul>
            <p class="aviso" style="font-size: 0.8em;">🎯 Evite: Alimentos ultraprocessados e frituras.</p>
        </div>
    `
};

// 3. LÓGICA DE CADASTRO E LOGIN
//------------------------------
const formLogin = document.getElementById('form-login');
const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', function(event) {
        event.preventDefault();
        const newEmail = document.getElementById('new-email').value.trim();
        const db = getDatabase();

        if (db[newEmail]) { alert('Erro: Usuário já existe.'); return; }

        const newUser = {
            pass: document.getElementById('new-password').value,
            name: document.getElementById('new-name').value,
            profile: 'user', start_weight: null, start_imc: null, height: null, goal: 'manter',
            current_diet: '', current_workout: '', messages: [], isNew: true
        };
        saveUserToDatabase(newEmail, newUser);
        alert('Cadastro realizado! Faça login.');
        window.location.href = 'index.html';
    });
}

if (formLogin) {
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault();
        const db = getDatabase();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value;
        const selectedProfile = document.getElementById('profile-select').value; 

        const auth = db[user];
        if (auth && auth.pass === pass && auth.profile === selectedProfile) {
            localStorage.setItem('currentUser', auth.name);
            localStorage.setItem('currentUserId', user);
            
            if(selectedProfile === 'user') {
                localStorage.setItem('userData', JSON.stringify(auth));
                window.location.href = 'usuario.html'; 
            } else {
                window.location.href = 'profissional.html';
            }
        } else {
            alert('Login inválido.');
        }
    });
}

// 4. DASHBOARD DO USUÁRIO
//------------------------

//puxa informações do local storange para manter comunicação do usuario com o proficional
if (document.getElementById('current-user-name')) {
    const userId = localStorage.getItem('currentUserId');
    const db = getDatabase();
    let userData = db[userId] || JSON.parse(localStorage.getItem('userData'));

    document.getElementById('current-user-name').textContent = userData.name;
    if (userData.height) document.getElementById('altura').value = userData.height;

    // CHAT DO USUÁRIO
    const chatHistory = document.getElementById('chat-history');
    function renderUserChat() {
        const freshData = getDatabase()[userId]; 
        const msgs = freshData.messages || [];
        
        if (msgs.length === 0) return;
        chatHistory.innerHTML = '';
        msgs.forEach(msg => {
            const div = document.createElement('div');
            div.className = `message-bubble ${msg.sender === 'user' ? 'msg-me' : 'msg-other'}`;
            div.innerHTML = `${msg.text} <div class="msg-info">${msg.time}</div>`;
            chatHistory.appendChild(div);
        });
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
    renderUserChat();

    document.getElementById('form-chat-user').addEventListener('submit', function(e) {
        e.preventDefault();
        const input = document.getElementById('user-msg-input');
        const text = input.value.trim();
        if(!text) return;
        
        const freshData = getDatabase()[userId]; // pega dados mais recentes
        if(!freshData.messages) freshData.messages = [];
        
        freshData.messages.push({
            sender: 'user', text: text,
            time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        });
        
        saveUserToDatabase(userId, freshData);
        input.value = '';
        renderUserChat();
    });
    

    if (userData.start_weight) {
        document.getElementById('start-weight').textContent = userData.start_weight;
        document.getElementById('start-imc').textContent = userData.start_imc ? userData.start_imc.toFixed(2) : '--';
        document.getElementById('status-evolucao').style.display = 'block';
    }

    // Exibi as Prescrições Médicas se tiver
    if (userData.current_diet || userData.current_workout) {
        const prescricaoDiv = document.createElement('div');
        prescricaoDiv.className = 'resultado';
        prescricaoDiv.style.borderColor = '#6f42c1'; 
        prescricaoDiv.innerHTML = `
            <h3 style="color: #6f42c1;">📋 Prescrição do Profissional</h3>
            <p><strong>Dieta:</strong><br> ${userData.current_diet || '...'}</p><hr>
            <p><strong>Treino:</strong><br> ${userData.current_workout || '...'}</p>
        `;
        document.getElementById('sugestao-dieta').parentNode.insertBefore(prescricaoDiv, document.getElementById('sugestao-dieta'));
    }

    //LÓGICA DA CALCULADORA IMC
    document.getElementById('form-imc').addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        const objetivoSelect = document.getElementById('objetivo-select');
        const objetivo = objetivoSelect.value;
        const objetivoTexto = objetivoSelect.options[objetivoSelect.selectedIndex].text;

        if (peso <= 0 || altura <= 0) {
            alert("Por favor, insira um peso e altura válidos.");
            return;
        }

        const imc = peso / (altura * altura);
        let categoria = '';
        let corResultado = '';

        // Classificação de peso 
        if (imc < 18.5) {
            categoria = 'Abaixo do peso';
            corResultado = '#ffc107'; 
        } else if (imc >= 18.5 && imc < 24.9) {
            categoria = 'Peso normal (Saudável)';
            corResultado = '#28a745'; 
        } else if (imc >= 25 && imc < 29.9) {
            categoria = 'Sobrepeso';
            corResultado = '#fd7e14'; 
        } else {
            categoria = 'Obesidade';
            corResultado = '#dc3545'; 
        }

        if (!userData.start_weight) { 
            userData.start_weight = peso; 
            userData.start_imc = imc; 
            document.getElementById('start-weight').textContent = peso;
            document.getElementById('start-imc').textContent = imc.toFixed(2);
            document.getElementById('status-evolucao').style.display = 'block';
        }
        userData.height = altura;
        userData.goal = objetivo;
        saveUserToDatabase(userId, userData);

        const divResultado = document.getElementById('resultado-imc');
        
        divResultado.innerHTML = `
            <h3 style="color: ${corResultado}; border-bottom: 1px solid #ccc; padding-bottom: 10px;">Resultado da Avaliação</h3>
            <p style="font-size: 1.1em;">Seu IMC é: <strong style="font-size: 1.4em;">${imc.toFixed(2)}</strong></p>
            <p>Classificação: <strong style="color: ${corResultado};">${categoria}</strong></p>
            <p>Objetivo Declarado: <strong>${objetivoTexto}</strong></p>
            <hr>
            <p style="font-size: 0.9em; color: #555;">Baseado no seu objetivo, veja as recomendações de dieta e treino abaixo.</p>
        `;
        divResultado.style.display = 'block';
        divResultado.style.borderLeft = `5px solid ${corResultado}`; 

        document.getElementById('current-weight-display').textContent = peso;
        document.getElementById('current-imc-display').textContent = imc.toFixed(2);

        document.getElementById('sugestao-dieta').innerHTML = DICAS_DIETA[objetivo];
        document.getElementById('sugestao-dieta').style.display = 'block';
        document.getElementById('sugestao-rotina').style.display = 'block';
        
        document.getElementById('rotina-exibida').innerHTML = '<p style="padding:20px; text-align:center; color:#666;">← Clique em "Casa" ou "Academia" acima para ver sua nova rotina.</p>';
        document.getElementById('rotina-exibida').style.border = '1px dashed #ccc';
    });

    // FUNÇÃO AUXILIAR
    function generateExerciseHTML(name, link) {
        // Retorna o HTML bonitinho com negrito e link de demo
        return `
            <li style="margin-bottom: 8px;">
                <strong>${name}</strong> 
                <a href="${link}" target="_blank" class="demo-link" style="color: #007BFF; font-size: 0.9em;">(Ver Demo)</a>
            </li>`;
    }

    // BOTÃO TREINO EM CASA
    document.getElementById('btn-casa').addEventListener('click', () => {
        const rotinaHTML = `
            <h4 style="color: #28A745;">🏡 Rotina em Casa (Peso do Corpo)</h4>
            <p><em>Foco: Resistência e Mobilidade</em></p>
            <ul style="text-align: left; margin-top: 10px;">
                ${generateExerciseHTML('Aquecimento: Polichinelos (3 min)', 'https://www.youtube.com/results?search_query=polichinelos')}
                ${generateExerciseHTML('Agachamento Livre (3 séries x 15)', 'https://www.youtube.com/results?search_query=agachamento+livre')}
                ${generateExerciseHTML('Flexão de Braço (3 séries x 10)', 'https://www.youtube.com/results?search_query=flexao+de+braco')}
                ${generateExerciseHTML('Abdominal Supra (3 séries x 20)', 'https://www.youtube.com/results?search_query=abdominal+supra')}
                ${generateExerciseHTML('Prancha (3 séries x 30seg)', 'https://www.youtube.com/results?search_query=prancha+abdominal')}
            </ul>
            <p class="aviso">Descanse 45 segundos entre as séries.</p>
        `;
        
        const divRotina = document.getElementById('rotina-exibida');
        divRotina.innerHTML = rotinaHTML;
        divRotina.style.border = '2px solid #28A745'; 
    });

    // BOTÃO TREINO ACADEMIA
    document.getElementById('btn-academia').addEventListener('click', () => {
        const rotinaHTML = `
            <h4 style="color: #007BFF;">🏋️ Rotina na Academia (Maquinário)</h4>
            <p><em>Foco: Força e Hipertrofia</em></p>
            <ul style="text-align: left; margin-top: 10px;">
                ${generateExerciseHTML('Aquecimento: Esteira/Bike (10 min)', 'https://www.youtube.com/results?search_query=aquecimento+esteira')}
                ${generateExerciseHTML('Leg Press 45º (3 séries x 12)', 'https://www.youtube.com/results?search_query=leg+press+45')}
                ${generateExerciseHTML('Supino Reto (3 séries x 12)', 'https://www.youtube.com/results?search_query=supino+reto')}
                ${generateExerciseHTML('Puxada Alta (3 séries x 12)', 'https://www.youtube.com/results?search_query=puxada+alta')}
                ${generateExerciseHTML('Cadeira Extensora (3 séries x 15)', 'https://www.youtube.com/results?search_query=cadeira+extensora')}
            </ul>
            <p class="aviso">Ajuste a carga para sentir dificuldade nas últimas repetições.</p>
        `;

        const divRotina = document.getElementById('rotina-exibida');
        divRotina.innerHTML = rotinaHTML;
        divRotina.style.border = '2px solid #007BFF';
    });
}

// 5. DASHBOARD PROFISSIONAL
//--------------------------
if (document.getElementById('current-doctor-name')) {
    document.getElementById('current-doctor-name').textContent = localStorage.getItem('currentUser') || 'Profissional';
    
    const patientListDiv = document.getElementById('patient-list');
    const chatHistoryDoc = document.getElementById('doc-chat-history');
    let activePatientId = null;

    function loadPatientList() {
        patientListDiv.innerHTML = ''; 
        const db = getDatabase();
        Object.keys(db).forEach(key => {
            if (db[key].profile === 'user') createPatientButton(db[key].name, db[key].goal, key);
        });
        DUMMY_PATIENTS.forEach(p => createPatientButton(p.name, p.goal, p.id));
    }

    function createPatientButton(name, goal, id) {
        const btn = document.createElement('button');
        btn.textContent = `${name} (${goal || '-'})`;
        btn.classList.add('patient-btn');
        btn.onclick = () => loadPatientEditor(id);
        patientListDiv.appendChild(btn);
    }

    function loadPatientEditor(id) {
        activePatientId = id;
        const db = getDatabase();
        const patientData = db[id] || DUMMY_PATIENTS.find(p => p.id === id);

        document.getElementById('empty-state').style.display = 'none';
        document.getElementById('patient-report').style.display = 'block';
        
        const imcShow = patientData.start_imc ? patientData.start_imc.toFixed(2) : (patientData.imc_current || '--');
        document.getElementById('report-header').innerHTML = `<h3>${patientData.name}</h3><p>IMC Ref: ${imcShow} | Objetivo: ${patientData.goal}</p>`;
        
        document.getElementById('edit-diet').value = patientData.current_diet || '';
        document.getElementById('edit-workout').value = patientData.current_workout || '';

        renderDocChat(patientData);
    }

    //CHAT DO MÉDICO 
    function renderDocChat(patientData) {
        chatHistoryDoc.innerHTML = '';
        const msgs = patientData.messages || [];

        if (msgs.length === 0) {
            chatHistoryDoc.innerHTML = '<p style="text-align:center; color:#ccc; padding-top:50px;">Sem mensagens.</p>';
            return;
        }
        msgs.forEach(msg => {
            const div = document.createElement('div');
            div.className = `message-bubble ${msg.sender === 'doctor' ? 'msg-me' : 'msg-other'}`;
            div.innerHTML = `${msg.text} <div class="msg-info">${msg.time}</div>`;
            chatHistoryDoc.appendChild(div);
        });
        chatHistoryDoc.scrollTop = chatHistoryDoc.scrollHeight;
    }

    document.getElementById('form-chat-doc').addEventListener('submit', function(e) {
        e.preventDefault();
        if(!activePatientId) return;
        const input = document.getElementById('doc-msg-input');
        const text = input.value.trim();
        if(!text) return;

        const db = getDatabase();
        if(db[activePatientId]) {
            if(!db[activePatientId].messages) db[activePatientId].messages = [];
            db[activePatientId].messages.push({
                sender: 'doctor', text: text,
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
            });
            localStorage.setItem('healthAppDB', JSON.stringify(db));
            input.value = '';
            renderDocChat(db[activePatientId]);
        } else {
            alert('Chat indisponível para usuários demo.');
        }
    });

    //salva a prescrição do nutricionista/proficional para o usuario
    document.getElementById('form-prescricao').addEventListener('submit', function(e) {
        e.preventDefault();
        if (!activePatientId) return;
        const db = getDatabase();
        if (db[activePatientId]) {
            db[activePatientId].current_diet = document.getElementById('edit-diet').value;
            db[activePatientId].current_workout = document.getElementById('edit-workout').value;
            localStorage.setItem('healthAppDB', JSON.stringify(db));
            alert('Prescrição Salva!');
        } else {
            alert('Simulação salva (usuário demo).');
        }
    });

    loadPatientList(); 
}