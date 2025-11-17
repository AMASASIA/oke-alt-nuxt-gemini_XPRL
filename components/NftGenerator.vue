<template>
  <div>
    <textarea v-model="prompt" placeholder="Describe your NFT idea"></textarea>
    <div style="margin-top:8px; display:flex; gap:8px">
      <button @click="generate" :disabled="loading">{{ loading ? 'Generating...' : '✨ Generate NFT' }}</button>
      <button @click="mint" :disabled="!generated || minting">{{ minting ? 'Minting...' : 'Mint on XRPL (placeholder)' }}</button>
    </div>
    <div v-if="generated" style="margin-top:10px; color:#444">
      <strong>Generated idea:</strong> {{ generated }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePreview } from '~/composables/usePreview'

const prompt = ref('')
const loading = ref(false)
const generated = ref('')
const minting = ref(false)
const { setPreview } = usePreview()

async function generate() {
  if (!prompt.value) {
    alert('Please describe your NFT idea first.')
    return
  }
  loading.value = true
  // Placeholder for Gemini AI image generation:
  await new Promise(r => setTimeout(r, 900))
  // For demo: use a simple generated SVG data URL based on prompt hash
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='400'><rect width='100%' height='100%' fill='#f6f6f6'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='32' fill='#222'>${escapeHtml(prompt.value.slice(0,40))}</text></svg>`
  const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  setPreview(dataUrl)
  generated.value = prompt.value
  loading.value = false
}

async function mint() {
  if (!generated.value) {
    alert('Generate first.')
    return
  }
  minting.value = true
  // Placeholder: implement XRPL mint flow here
  await new Promise(r => setTimeout(r, 1000))
  alert('Mint simulated (placeholder). Implement XRPL testnet mint in backend or with wallet SDK.')
  minting.value = false
}

function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }
</script>
