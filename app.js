// program for lower case

function lowercase() {
    let userText = document.getElementById("userText").value.toLowerCase();
    let result = document.getElementById("output");

    result.innerHTML = `<strong>${userText}</strong>`;
}

// program for upper case

function uppercase() {
    let userText = document.getElementById("userText").value.toUpperCase();
    let result = document.getElementById("output");

    result.innerHTML = `<strong>${userText}</strong>`;
}

// program for capitilize case

function capitilize() {
    let userText = document.getElementById("userText").value;
    let arr = userText.split(" ");
    console.log(arr);

    let resultArr = [];
    for (let i = 0; i < arr.length; i++) {
        resultArr.push(arr[i][0].toUpperCase() + arr[i].slice(1).toLowerCase());
    }

    let final = resultArr.join(" ");
    let result = document.getElementById("output");

    result.innerHTML = `<strong>${final}</strong>`;
    
}

// program for italic

function italic() {
    let userText = document.getElementById("userText").value;
    let result = document.getElementById("output");

    result.innerHTML = `<em>${userText}</em>`
}

// program for bold 

function bold() {
  let userText = document.getElementById("userText").value.bold();
  let result = document.getElementById("output");

  result.innerHTML = `<strong>${userText}</strong>`;
}

// program for Bold Italics Sans Serif

function makeSansSerif() {
    let userText = document.getElementById("userText").value;
    document.getElementById("output").innerHTML = `<span style="font-family: sans-serif;">${userText}</span>`;
}

// program for Bold Cursive

function makeBoldCursive() {
    let userText = document.getElementById("userText").value;
    document.getElementById("output").innerHTML = `<strong><span style="font-family: cursive;">${userText}</span></strong>`;
}

// program for upside down

function makeUpsideDown() {
      let userText = document.getElementById("userText").value.toLowerCase();

      // Letters mapping for upside down effect
      const map = {
        a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
        i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'ʃ', m: 'ɯ', n: 'u', o: 'o', p: 'd',
        q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
        y: 'ʎ', z: 'z',
        0: '0', 1: 'Ɩ', 2: 'ᄅ', 3: 'Ɛ', 4: 'ㄣ', 5: 'ϛ', 6: '9', 7: 'ㄥ', 8: '8', 9: '6',
        '.': '˙', ',': "'", "'": ',', '"': ',,', '!': '¡', '?': '¿'
      };

      // Replace each letter with its upside down version
      let flipped = "";
      for (let i = 0; i < userText.length; i++) {
        flipped += map[userText[i]] || userText[i];
      }

      // Reverse the string so it looks upside down
      let finalText = flipped.split("").reverse().join("");

      document.getElementById("output").innerText = finalText;
    }

// program for reverse
 
function makeUpsideDown1() {
      let userText = document.getElementById("userText").value;
      let reversedText = userText.split("").reverse().join("");
      document.getElementById("output").innerText = reversedText;
    }


// copy to text program    

function copyText() {
  let output = document.getElementById("output").innerText;

  navigator.clipboard.writeText(output).then(() => {
    alert("Copied to clipboard!");
  }).catch(err => {
    alert("Failed to copy: " + err);
  });
}
