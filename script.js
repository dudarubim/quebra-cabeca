const piecesContainer =
    document.getElementById("pieces-container");

const board =
    document.getElementById("board");

const timerElement =
    document.getElementById("timer");

const scoreElement =
    document.getElementById("score");

const piecesElement =
    document.getElementById("pieces");

const restartButton =
    document.getElementById("restart");

const message =
    document.getElementById("message");


let draggedPiece = null;

let score = 0;

let placedPieces = 0;

let seconds = 0;

let timer = null;


// ========================================
// CRIAR PEÇAS
// ========================================

function createPuzzle() {

    piecesContainer.innerHTML = "";

    board.innerHTML = "";


    for (let i = 1; i <= 9; i++) {

        // ================================
        // CRIA PEÇA
        // ================================

        const piece =
            document.createElement("div");

        piece.classList.add("piece");

        piece.dataset.piece = i;

        piece.draggable = true;


        // ================================
        // POSIÇÃO DA IMAGEM
        // ================================

        const position =
            i - 1;

        const row =
            Math.floor(position / 3);

        const column =
            position % 3;


        piece.style.backgroundPosition =
            `${column * 50}% ${row * 50}%`;


        // ================================
        // EVENTOS
        // ================================

        piece.addEventListener(
            "dragstart",
            dragStart
        );

        piece.addEventListener(
            "dragend",
            dragEnd
        );


        piecesContainer.appendChild(piece);


        // ================================
        // CRIA ESPAÇO
        // ================================

        const slot =
            document.createElement("div");

        slot.classList.add("slot");

        slot.dataset.piece = i;


        slot.addEventListener(
            "dragover",
            dragOver
        );

        slot.addEventListener(
            "dragleave",
            dragLeave
        );

        slot.addEventListener(
            "drop",
            drop
        );


        board.appendChild(slot);
    }


    shufflePieces();
}


// ========================================
// COMEÇOU A ARRASTAR
// ========================================

function dragStart(event) {

    draggedPiece =
        event.currentTarget;

    draggedPiece.classList.add(
        "dragging"
    );

    event.dataTransfer.effectAllowed =
        "move";

    event.dataTransfer.setData(
        "text/plain",
        draggedPiece.dataset.piece
    );


    startTimer();
}


// ========================================
// TERMINOU
// ========================================

function dragEnd(event) {

    event.currentTarget.classList.remove(
        "dragging"
    );

    document
        .querySelectorAll(".slot")
        .forEach(slot => {

            slot.classList.remove(
                "over"
            );

        });
}


// ========================================
// DRAG OVER
// ========================================

function dragOver(event) {

    event.preventDefault();

    const slot =
        event.currentTarget;


    if (
        slot.children.length === 0
    ) {

        slot.classList.add(
            "over"
        );
    }
}


// ========================================
// DRAG LEAVE
// ========================================

function dragLeave(event) {

    event.currentTarget.classList.remove(
        "over"
    );
}


// ========================================
// DROP
// ========================================

function drop(event) {

    event.preventDefault();

    const slot =
        event.currentTarget;


    slot.classList.remove(
        "over"
    );


    if (!draggedPiece) return;


    // Espaço ocupado

    if (slot.children.length > 0) {

        draggedPiece = null;

        return;
    }


    const pieceNumber =
        draggedPiece.dataset.piece;

    const correctNumber =
        slot.dataset.piece;


    // ====================================
    // CORRETO
    // ====================================

    if (
        pieceNumber === correctNumber
    ) {

        slot.appendChild(
            draggedPiece
        );

        slot.classList.add(
            "correct"
        );

        draggedPiece.draggable =
            false;

        placedPieces++;

        score += 100;


        scoreElement.textContent =
            score;

        piecesElement.textContent =
            `${placedPieces}/9`;


        draggedPiece = null;


        // ================================
        // VITÓRIA
        // ================================

        if (
            placedPieces === 9
        ) {

            clearInterval(timer);

            timer = null;


            message.textContent =
                `🎉 Você conseguiu! Tempo: ${timerElement.textContent}`;

            message.classList.add(
                "success"
            );
        }

    }

    // ====================================
    // ERRADO
    // ====================================

    else {

        score -= 10;

        if (score < 0) {
            score = 0;
        }


        scoreElement.textContent =
            score;


        slot.animate(
            [
                {
                    transform:
                        "translateX(0)"
                },

                {
                    transform:
                        "translateX(-8px)"
                },

                {
                    transform:
                        "translateX(8px)"
                },

                {
                    transform:
                        "translateX(0)"
                }
            ],

            {
                duration: 300
            }
        );


        draggedPiece = null;
    }
}


// ========================================
// TIMER
// ========================================

function startTimer() {

    if (timer !== null) return;


    timer = setInterval(() => {

        seconds++;


        const minutes =
            Math.floor(seconds / 60);

        const secs =
            seconds % 60;


        timerElement.textContent =
            `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    }, 1000);
}


// ========================================
// EMBARALHAR
// ========================================

function shufflePieces() {

    const pieces = [
        ...piecesContainer.children
    ];


    pieces.sort(
        () => Math.random() - 0.5
    );


    pieces.forEach(piece => {

        piecesContainer.appendChild(
            piece
        );

    });
}


// ========================================
// NOVO JOGO
// ========================================

function restartGame() {

    clearInterval(timer);

    timer = null;

    score = 0;

    placedPieces = 0;

    seconds = 0;

    draggedPiece = null;


    scoreElement.textContent =
        "0";

    piecesElement.textContent =
        "0/9";

    timerElement.textContent =
        "00:00";


    message.textContent = "";

    message.classList.remove(
        "success"
    );


    createPuzzle();
}


// ========================================
// BOTÃO
// ========================================

restartButton.addEventListener(
    "click",
    restartGame
);


// ========================================
// INICIAR
// ========================================

createPuzzle();