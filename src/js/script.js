//Declarações dos Elementos usando DOM(Document Object Model)
const videoElemento = document.getElementById("video");
const botaoScanear = document.getElementById("btn-texto");
const resultado = document.getElementById("saida");
const canvas = document.getElementById("canvas");

//Função assincrona para habilitar a câmera
async function configurarCamera(){
    //Tratamento de erros
    try{
        // Chama a api do navegador para solicitar acesso
        const midia= await navigator.mediaDevices.getUserMedia({
            // Habilita a câmera traseira
            video:{ facingMode: "environment"},
            //o audio não será capturado
            audio:false
        });
        // Recebe a função midia para ser executada
        videoElemento.srcObject=midia;
        // Força a reprodução do video
        videoElemento.play();

    }catch(erro){
        resultado.innerText="Erro ao acessar a Câmera",erro;
    }
}
// Executando a função
configurarCamera();

// Função para capturar o texto da câmera
botaoScanear.onclick =async ()=>{
    botaoScanear.disabled=true // Habilitando a câmera
    resultado.innerText="Fazendo a leitura do texto...aguarde";

    // Define o canvas para iniciar a leitura
    const contexto = canvas.getContext("2d");

    // Ajusta o tamanho do canvas para o tamanho real do vídeo 
    canvas.width =videoElemento.videoWidth;
    canvas.height = videoElemento.videoWeight;

    // Aplicas o filtro para melhorar o OCR
    contexto.filter='contrate(1.2) grayscale(1)';

    // Desenha o video no canvas
    contexto.drawImage(videoElemento, 0,0,canvas.width, canvas.height)

    try{
        const {data:{ text }} = await Tesseract.recognize(
            canvas,
            'por' // Define o idioma
        );
        // Remove os espaços em branco
        const textoFinal = text.trim();
        // Estrutura condicional ternaria ? = if : = else
        resultado.innerText=textoFinal.lenght > 0 ? textoFinal: "Não foi possível identificar o texto"

    }catch(erro){
        resultado.innerText="Erro no processamento",erro
    }
    finally{
        botaoScanear.disabled = false; // Desabilita o botão para fazer nova captura 
    }

}