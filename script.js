function gerarPlano() {
    const tituloOriginal = document.title;
    document.title = "Planejamento_Semanal";
    window.print();
    document.title = tituloOriginal;
}

const btnTopo = document.getElementById("btn-topo");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btnTopo.style.display = "flex";
    } else {
        btnTopo.style.display = "none";
    }
});

btnTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.querySelector(".btn-planejamento").addEventListener("click", (evento) => {
    evento.preventDefault();
    const alvo = document.getElementById("Tabela");
    const header = document.querySelector(".container-inicial");
    const posicao = alvo.getBoundingClientRect().top + window.scrollY - header.offsetHeight;

    window.scrollTo({
        top: posicao,
        behavior: "smooth"
    });
});

document.querySelector(".como-planejar").addEventListener("click", () => {
    const aviso = document.createElement("div");
    aviso.innerHTML = `
        <div style="
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3000;
        ">
            <div style="
                background: white;
                padding: 24px;
                border-radius: 12px;
                max-width: 420px;
                text-align: center;
                font-family: Poppins, sans-serif;
            ">
                <h3 style="color:#2e8b57;">Como fazer o planejamento</h3>
                <p>
                    É bem simples 😊<br><br>
                    Basta preencher a tabela com suas atividades
                    e clicar em <strong>Imprimir / Salvar em PDF</strong>.
                    Na janela de impressão, escolha "Salvar como PDF"
                    como destino (ou selecione sua impressora).
                </p>
                <button id="fecharAviso"
                    style="
                        margin-top: 16px;
                        background:#4CAF50;
                        color:white;
                        border:none;
                        padding:10px 20px;
                        border-radius:8px;
                        cursor:pointer;
                    ">
                    Entendi
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(aviso);

    document.getElementById("fecharAviso").onclick = () => {
        aviso.remove();
    };
});







