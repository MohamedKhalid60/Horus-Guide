// خدمة التعرف على الصور: بتبعت الصورة Base64 لخدمة الـ Prediction
// وترجع اسم المعلم ونسبة الثقة { name, score }
const API_URL =
  import.meta.env.VITE_PREDICTION_API_URL ||
  'https://horus-project.onrender.com/predect'

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export async function predictImage(base64Image) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: base64Image }),
  })
  if (!response.ok) throw new Error(`Prediction service error: ${response.status}`)
  const data = await response.json()
  return { name: data.name, score: data.score }
}
