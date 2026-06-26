

let a = document.getElementById("main")

let s = [
    `https://i.pinimg.com/736x/a7/c2/5b/a7c25bb82fe7c0bc2636dd133923b034.jpg`,
`https://i.pinimg.com/736x/8d/b4/de/8db4debe662fc58801893ce33550b892.jpg`,
`https://i.pinimg.com/736x/b6/09/1a/b6091a24bdaf246a4d49d6a01fe0e2a5.jpg`,
`https://i.pinimg.com/736x/a3/42/d9/a342d9bcb58e6ef62d422e35bb217b92.jpg`,
`https://i.pinimg.com/736x/a2/35/33/a23533e8e0acc23b367901f437219e2b.jpg`,
`https://i.pinimg.com/736x/2a/98/6f/2a986fd1ff935616811766a8f1cd9f3f.jpg`
];

let clutter = ""

for(let i = 1; i < 85; i++){

    let randomIndex = Math.floor(Math.random() * 6)

    clutter += `
    <div class="card">   <img src="${s[randomIndex]}" />
    
    </div>`
}

a.innerHTML = clutter
//https://i.pinimg.com/736x/8d/b4/de/8db4debe662fc58801893ce33550b892.jpg

//https://i.pinimg.com/736x/b6/09/1a/b6091a24bdaf246a4d49d6a01fe0e2a5.jpg

//https://i.pinimg.com/736x/a2/35/33/a23533e8e0acc23b367901f437219e2b.jpg

//https://i.pinimg.com/736x/2a/98/6f/2a986fd1ff935616811766a8f1cd9f3f.jpg

//https://i.pinimg.com/736x/a7/c2/5b/a7c25bb82fe7c0bc2636dd133923b034.jpg

//https://i.pinimg.com/736x/a3/42/d9/a342d9bcb58e6ef62d422e35bb217b92.jpg