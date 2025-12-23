let selectedFiles = [];
let convertedResults = [];
let currentFileIndex = 0;

// Elementos do DOM
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileCount = document.getElementById('fileCount');
const fileList = document.getElementById('fileList');
const convertBtn = document.getElementById('convertBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const emptyState = document.getElementById('emptyState');
const resultTabs = document.getElementById('resultTabs');
const resultActions = document.getElementById('resultActions');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const fileSelector = document.getElementById('fileSelector');
const currentFileSelect = document.getElementById('currentFileSelect');
const markdownPreview = document.getElementById('markdownPreview');
const markdownCode = document.getElementById('markdownCode');
const metadataContent = document.getElementById('metadataContent');

// Drag and Drop
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    
    const files = Array.from(e.dataTransfer.files);
    handleFileSelect(files);
});

// File Input
fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    handleFileSelect(files);
});

function handleFileSelect(files) {
    // Filtrar apenas PDFs
    const pdfFiles = files.filter(file => file.type === 'application/pdf');
    
    if (pdfFiles.length === 0) {
        showError('Por favor, selecione apenas arquivos PDF válidos.');
        return;
    }

    // Verificar tamanho
    const oversizedFiles = pdfFiles.filter(file => file.size > 10 * 1024 * 1024);
    if (oversizedFiles.length > 0) {
        showError(`Alguns arquivos são muito grandes (máx: 10MB): ${oversizedFiles.map(f => f.name).join(', ')}`);
        return;
    }

    // Limitar a 10 arquivos
    if (pdfFiles.length > 10) {
        showError('Máximo de 10 arquivos por vez.');
        return;
    }

    selectedFiles = pdfFiles;
    displaySelectedFiles();
    
    fileInfo.classList.remove('hidden');
    convertBtn.classList.remove('hidden');
    error.classList.add('hidden');
}

function displaySelectedFiles() {
    fileCount.textContent = selectedFiles.length;
    fileList.innerHTML = '';
    
    selectedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'flex items-center justify-between p-3 bg-blue-50 rounded-lg';
        fileItem.innerHTML = `
            <div class="flex items-center flex-1">
                <i class="fas fa-file-pdf text-red-500 text-xl mr-3"></i>
                <div class="flex-1">
                    <p class="font-semibold text-gray-800 text-sm">${file.name}</p>
                    <p class="text-xs text-gray-600">${formatFileSize(file.size)}</p>
                </div>
            </div>
            <button onclick="removeFile(${index})" class="text-red-500 hover:text-red-700 ml-2">
                <i class="fas fa-times"></i>
            </button>
        `;
        fileList.appendChild(fileItem);
    });
}

function removeFile(index) {
    selectedFiles.splice(index, 1);
    
    if (selectedFiles.length === 0) {
        clearFiles();
    } else {
        displaySelectedFiles();
    }
}

function clearFiles() {
    selectedFiles = [];
    fileInput.value = '';
    fileInfo.classList.add('hidden');
    convertBtn.classList.add('hidden');
    error.classList.add('hidden');
}

async function convertPdf() {
    if (selectedFiles.length === 0) return;

    const formData = new FormData();
    
    // Se for apenas um arquivo, usar endpoint simples
    if (selectedFiles.length === 1) {
        formData.append('file', selectedFiles[0]);
    } else {
        // Múltiplos arquivos
        selectedFiles.forEach(file => {
            formData.append('files', file);
        });
    }

    convertBtn.classList.add('hidden');
    loading.classList.remove('hidden');
    error.classList.add('hidden');
    emptyState.classList.add('hidden');
    resultTabs.classList.add('hidden');

    try {
        const endpoint = selectedFiles.length === 1 
            ? '/api/pdf/convert' 
            : '/api/pdf/convert-multiple';
            
        const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Erro ao converter PDF');
        }

        const data = await response.json();
        
        // Normalizar resposta (sempre array)
        convertedResults = Array.isArray(data) ? data : [data];
        currentFileIndex = 0;
        
        displayResults();
        
    } catch (err) {
        showError(err.message);
        convertBtn.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
    }
}

function displayResults() {
    if (convertedResults.length === 0) return;
    
    // Mostrar resultado
    resultTabs.classList.remove('hidden');
    resultActions.classList.remove('hidden');
    
    // Mostrar botão "Baixar Todos" se múltiplos arquivos
    if (convertedResults.length > 1) {
        downloadAllBtn.classList.remove('hidden');
        fileSelector.classList.remove('hidden');
        
        // Popular selector
        currentFileSelect.innerHTML = '';
        convertedResults.forEach((result, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${index + 1}. ${result.fileName}`;
            currentFileSelect.appendChild(option);
        });
    } else {
        downloadAllBtn.classList.add('hidden');
        fileSelector.classList.add('hidden');
    }
    
    // Mostrar primeiro arquivo
    displayCurrentFile();
    
    // Mostrar tab de preview por padrão
    switchTab('preview');
}

function displayCurrentFile() {
    const data = convertedResults[currentFileIndex];
    
    // Renderizar preview
    markdownPreview.innerHTML = renderMarkdown(data.markdown);

    // Mostrar código Markdown
    markdownCode.textContent = data.markdown;

    // Mostrar metadados
    let metadataHtml = `<p><strong>Arquivo:</strong> ${data.fileName}</p>`;
    metadataHtml += `<p><strong>Páginas:</strong> ${data.pageCount}</p>`;
    
    if (data.metadata.title) {
        metadataHtml += `<p><strong>Título:</strong> ${data.metadata.title}</p>`;
    }
    if (data.metadata.author) {
        metadataHtml += `<p><strong>Autor:</strong> ${data.metadata.author}</p>`;
    }
    if (data.metadata.subject) {
        metadataHtml += `<p><strong>Assunto:</strong> ${data.metadata.subject}</p>`;
    }
    if (data.metadata.creator) {
        metadataHtml += `<p><strong>Criador:</strong> ${data.metadata.creator}</p>`;
    }

    metadataContent.innerHTML = metadataHtml;
}

function switchCurrentFile() {
    currentFileIndex = parseInt(currentFileSelect.value);
    displayCurrentFile();
}

function renderMarkdown(markdown) {
    // Conversão básica de Markdown para HTML
    let html = markdown;

    // Frontmatter (remover da visualização)
    html = html.replace(/^---[\s\S]*?---\n\n/, '');

    // Code blocks
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\_(.*?)\_/g, '<em>$1</em>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');

    // Lists
    html = html.replace(/^\s*-\s+(.*)$/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    // Paragraphs
    html = html.split('\n\n').map(para => {
        if (!para.match(/^<[hul]/)) {
            return `<p>${para}</p>`;
        }
        return para;
    }).join('\n');

    return html;
}

function switchTab(tab) {
    const previewTab = document.getElementById('previewTab');
    const markdownTab = document.getElementById('markdownTab');
    const previewContent = document.getElementById('previewContent');
    const markdownContent = document.getElementById('markdownContent');

    if (tab === 'preview') {
        previewTab.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
        previewTab.classList.remove('text-gray-600');
        markdownTab.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600');
        markdownTab.classList.add('text-gray-600');
        
        previewContent.classList.remove('hidden');
        markdownContent.classList.add('hidden');
    } else {
        markdownTab.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
        markdownTab.classList.remove('text-gray-600');
        previewTab.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600');
        previewTab.classList.add('text-gray-600');
        
        markdownContent.classList.remove('hidden');
        previewContent.classList.add('hidden');
    }
}

async function copyMarkdown() {
    const currentMarkdown = convertedResults[currentFileIndex].markdown;
    
    try {
        await navigator.clipboard.writeText(currentMarkdown);
        
        // Feedback visual
        const btn = event.target.closest('button');
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check mr-2"></i>Copiado!';
        btn.classList.remove('bg-gray-500', 'hover:bg-gray-600');
        btn.classList.add('bg-green-500');
        
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.classList.remove('bg-green-500');
            btn.classList.add('bg-gray-500', 'hover:bg-gray-600');
        }, 2000);
    } catch (err) {
        showError('Erro ao copiar para a área de transferência');
    }
}

function downloadMarkdown() {
    const result = convertedResults[currentFileIndex];
    const blob = new Blob([result.markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function downloadAllMarkdown() {
    convertedResults.forEach(result => {
        const blob = new Blob([result.markdown], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = result.fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Pequeno delay entre downloads
        setTimeout(() => {}, 100);
    });
    
    // Feedback visual
    const btn = event.target;
    const originalHtml = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check mr-2"></i>Baixados!';
    btn.classList.remove('bg-green-500', 'hover:bg-green-600');
    btn.classList.add('bg-green-600');
    
    setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.classList.remove('bg-green-600');
        btn.classList.add('bg-green-500', 'hover:bg-green-600');
    }, 2000);
}

function showError(message) {
    errorMessage.textContent = message;
    error.classList.remove('hidden');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
