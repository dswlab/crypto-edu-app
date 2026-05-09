"use client";

import React, { useState, useEffect } from "react";
import { Lock, Unlock, Key, Type, Binary, ArrowRightLeft } from "lucide-react";

export default function CryptoApp() {
  const [inputText, setInputText] = useState("");
  const [key, setKey] = useState("42"); // Default 8-bit key (as decimal)
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [stepDetails, setStepDetails] = useState<{
    original: string;
    binary: string;
    xorResult: string;
  } | null>(null);

  // Ensure key is always a valid 8-bit number (0-255)
  const validateKey = (val: string) => {
    let num = parseInt(val, 10);
    if (isNaN(num)) num = 0;
    if (num > 255) num = 255;
    if (num < 0) num = 0;
    setKey(num.toString());
  };

  const handleKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setKey(val);
    validateKey(val);
  };

  const encrypt = (text: string, keyVal: number) => {
    let binaryStr = "";
    let hexResult = "";
    let steps: any = { original: text, binary: "", xorResult: "" };

    for (let i = 0; i < text.length; i++) {
      const charCode = text.charCodeAt(i);
      const binary = charCode.toString(2).padStart(8, "0");
      binaryStr += binary + " ";

      const xored = charCode ^ keyVal;
      hexResult += xored.toString(16).padStart(2, "0");
    }

    steps.binary = binaryStr.trim();
    steps.xorResult = hexResult;
    setStepDetails(steps);
    setOutput(hexResult);
    return hexResult;
  };

  const decrypt = (hex: string, keyVal: number) => {
    let resultText = "";
    let binaryStr = "";
    let steps: any = { original: "", binary: "", xorResult: "" };

    // Hex string is pairs of characters
    for (let i = 0; i < hex.length; i += 2) {
      const pair = hex.substring(i, i + 2);
      if (pair.length < 2) break;
      const byte = parseInt(pair, 16);
      const originalCharCode = byte ^ keyVal;
      const char = String.fromCharCode(original.charCodeAt(0) === undefined ? 0 : originalCharCode); // This logic is slightly flawed in the draft, let's fix below

      // Corrected decryption loop
    }
    return ""; // Placeholder for rewrite
  };

  // Re-implementing properly
  const runProcess = () => {
    const k = parseInt(key, 10) || 0;
    if (mode === "encrypt") {
      let binaryParts: string[] = [];
      let hexParts: string[] = [];

      for (let i = 0; i < inputText.length; i++) {
        const charCode = inputText.charCodeAt(i);
        const bin = charCode.toString(2).padStart(8, "0");
        const xored = charCode ^ k;
        binaryParts.push(bin);
        hexParts.push(xored.toString(16).padStart(2, "0"));
      }

      const finalHex = hexParts.join("");
      setStepDetails({
        original: inputText,
        binary: binaryParts.join(" "),
        xorResult: finalHex,
      });
      setOutput(finalHex);
    } else {
      // Decrypt mode (hex to text)
      let decryptedText = "";
      let binaryParts: string[] = [];
      let hexParts: string[] = [];

      // Clean input (remove spaces if any)
      const cleanHex = inputText.replace(/\s/g, "");

      for (let i = 0; i < cleanHex.length; i += 2) {
        const pair = cleanHex.substring(i, i + 2);
        if (pair.length < 2) break;
        const byte = parseInt(pair, 16);
        const originalCharCode = byte ^ k;
        const char = String.fromCharCode(originalCharCode);

        decryptedText += char;
        binaryParts.push(originalCharCode.toString(2).padStart(8, "0"));
        hexParts.push(pair);
      }

      setStepDetails({
        original: decryptedText,
        binary: binaryParts.join(" "),
        xorResult: cleanHex,
      });
      setOutput(decryptedText);
    }
  };

  // Trigger calculation on input change
  useEffect(() => {
    if (inputText || mode === "decrypt") {
       runProcess();
    }
  }, [inputText, key, mode]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-blue-600 mb-4 flex items-center justify-center gap-3">
            <Lock className="w-10 h-10" />
            비밀 암호 만들기
          </h1>
            <p className="text-gray-600 text-lg font-medium">
              알파벳을 이진수로 바꾸고 마법의 키로 섞어보세요!
            </p>
        </header>

        {/* Mode Switcher */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1 rounded-full shadow-md flex border border-blue-100">
            <button
              onClick={() => { setMode("encrypt"); setInputText(""); setOutput(""); }}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                mode === "encrypt" ? "bg-blue-500 text-white shadow-inner" : "text-gray-500 hover:text-blue-500"
              }`}
            >
              암호 만들기 (Encrypt)
            </button>
            <button
              onClick={() => { setMode("decrypt"); setInputText(""); setOutput(""); }}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                mode === "decrypt" ? "bg-blue-500 text-white shadow-inner" : "text-gray-500 hover:text-blue-500"
              }`}
            >
              암호 풀기 (Decrypt)
            </button>
          </div>
        </div>

        <div className="grid gap-8">
          {/* Input Card */}
          <section className="bg-white rounded-3xl shadow-xl p-6 border-t-8 border-blue-400 transform hover:scale-[1.01] transition-transform">
            <div className="flex items-center gap-2 mb-4 text-blue-700 font-bold text-xl">
              {mode === "encrypt" ? <Type className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
              {mode === "encrypt" ? "내용 입력하기" : "암호(Hex) 입력하기"}
            </div>
            <textarea
              className="w-full h-32 p-4 text-2xl font-mono border-2 border-blue-100 rounded-2xl focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all outline-none resize-none"
              placeholder={mode === "encrypt" ? "여기에 글자를 써보세요 (예: ABC)" : "여기에 암호(Hex)를 넣어보세요 (예: 414243)"}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </section>

          {/* Key Card */}
          <section className="bg-white rounded-3xl shadow-xl p-6 border-t-8 border-yellow-400 transform hover:scale-[1.01] transition-transform">
            <div className="flex items-center gap-2 mb-4 text-yellow-700 font-bold text-xl">
              <Key className="w-6 h-6" />
              마법의 비밀키 (0~255)
            </div>
            <input
              type="number"
              className="w-full p-4 text-3xl font-mono border-2 border-yellow-100 rounded-2xl focus:border-yellow-400 focus에는:ring-4 focus:ring-yellow-50 transition-all outline-none"
              value={key}
              onChange={handleKeyChange}
              min="0"
              max="255"
            />
          </section>

          {/* Output Card */}
          <section className="bg-blue-600 rounded-3xl shadow-2xl p-6 text-white transform hover:scale-[1.01] transition-transform">
            <div className="flex items-center gap-2 mb-4 font-bold text-xl">
              <ArrowRightLeft className="w-6 h-6" />
              {mode === "encrypt" ? "완성된 암호!" : "풀린 내용!"}
            </div>
            <div className="bg-blue-700/50 p-4 rounded-2xl text-3xl font-mono break-all min-h-[80px] flex items-center">
              {output || "결과가 여기에 나타나요"}
            </div>
          </section>

          {/* Step-by-step Breakdown (Educational) */}
          {stepDetails && (
            <section className="bg-white rounded-3xl shadow-lg p-6 border-2 border-dashed border-blue-200">
              <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                <Binary className="w-5 h-5" />
                암호가 만들어지는 과정 (Step-by-step)
              </h3>

              <div className="space-y-6">
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">1. 원래 글자</p>
                  <p className="text-2xl font-mono text-gray-800">{stepDetails.original}</p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">2. 이진수(Binary)로 변환</p>
                  <div className="bg-gray-50 p-3 rounded-xl font-mono text-xs md:text-sm break-all leading-relaxed text-blue-600">
                    {stepDetails.binary}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">3. 비밀키와 XOR 연산 결과 (Hex)</p>
                  <div className="bg-yellow-50 p-3 rounded-xl font-mono text-lg text-yellow-700 break-all">
                    {stepDetails.xorResult}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        <footer className="mt-16 pb-8 text-center text-gray-400 text-sm">
          <p>© 2026 초등 암호 수업 프로젝트</p>
        </footer>
      </div>
    </main>
  );
}
