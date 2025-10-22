
    // Variables
    let tImages = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"]
    let tImagesDouble = tImages.concat(tImages);
    let plateau = document.getElementById("mon-plateau");
    let tTeste = [];
    let paireTrouve = 0;

    // mélange le tableau
    tImagesDouble.sort(() => Math.random() - 0.5);

    // crée les éléments img et les ajoute au plateau
    for (let i = 0; i < tImagesDouble.length; i++) {
        let img = document.createElement("img");
        // img.setAttribute("src", "images/"+tImagesDouble[i]);
        img.setAttribute("src", "images/dos.jpg");
        img.setAttribute("alt", tImagesDouble[i]);
        plateau.appendChild(img);
        img.addEventListener("click", retourner);
    }

    let images = document.querySelectorAll("#mon-plateau img");

    // fonctions
    function retourner() {
        this.setAttribute("src", "images/"+this.getAttribute("alt"));
        tTeste.push(this.getAttribute("alt"));

        if (tTeste.length === 2) {
            if (tTeste[0] === tTeste[1]) {
                document.getElementById("info").innerText = "Bravo, vous avez trouvé une paire !";
                paireTrouve ++;
                tTeste = [];
            } else {
                document.getElementById("info").innerText = "Dommage, essayez encore !";
                setTimeout(() => {
                    for (let i = 0; i < images.length; i++) {
                        if (images[i].getAttribute("alt") === tTeste[0] || images[i].getAttribute("alt") === tTeste[1]) {
                            images[i].setAttribute("src", "images/dos.jpg");
                        }
                    }
                    tTeste = [];
                }, 1000);
            }
        }
        if (paireTrouve === tImages.length) {
            document.getElementById("info").innerText = "Félicitations, vous avez trouvé toutes les paires !";
        }
    }
