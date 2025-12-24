function gerarPlano() {
    const element = document.getElementById("area-gerar");

    const opt = {
        margin: 5,
        filename: "Planejamento_Semanal.pdf",
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollX: 0,
            scrollY: 0,
            windowWidth: 1200   // 🔥 FIXO, NÃO DINÂMICO
        },
        jsPDF: {
            unit: 'mm',
            format: 'a3',
            orientation: 'landscape'
        }
    };

    html2pdf().set(opt).from(element).save();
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
                    e clicar em <strong>Salvar Planejamento em PDF</strong>
                    para salvar ou imprimir.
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











