function summarizeText() {

    let text = document.getElementById("inputText").value;

    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    // Split text into sentences
    let sentences = text.match(/[^.!?]+[.!?]+/g);

    if (!sentences) {
        document.getElementById("output").innerText = text;
        return;
    }

    // Word frequency
    let words = text.toLowerCase().match(/\w+/g);

    let frequency = {};

    words.forEach(word => {
        if (frequency[word]) {
            frequency[word]++;
        } else {
            frequency[word] = 1;
        }
    });

    // Score sentences
    let sentenceScores = sentences.map(sentence => {

        let sentenceWords = sentence.toLowerCase().match(/\w+/g);

        let score = 0;

        sentenceWords.forEach(word => {
            score += frequency[word] || 0;
        });

        return {
            sentence: sentence,
            score: score
        };
    });

    // Sort by score
    sentenceScores.sort((a, b) => b.score - a.score);

    // Take top 2 sentences
    let summary = sentenceScores
        .slice(0, 2)
        .map(item => item.sentence)
        .join(" ");

    document.getElementById("output").innerText = summary;
}