<template>
  <div class="container">
    <h1>XRP NFT Minter</h1>
    <p class="muted">Create unique NFTs powered by Gemini AI & XRPL Testnet</p>

    <WalletStatus />

    <h2>1 Create Your NFT</h2>
    <p class="muted">Describe your NFT idea</p>

    <NftGenerator />

    <div style="margin-top:18px">
      <button @click="viewCollection" class="link">View My Collection</button>
      <span style="margin-left:8px; color:#666">See all your minted NFTs</span>
    </div>

    <h2 style="margin-top:22px">NFT Preview</h2>
    <div class="preview">
      <div v-if="previewUrl">
        <img :src="previewUrl" style="max-width:100%; max-height:220px; border-radius:6px" />
      </div>
      <div v-else class="muted">Generate an NFT to see the preview here</div>
    </div>
  </div>
</template>

<script setup>
import WalletStatus from '~/components/WalletStatus.vue'
import NftGenerator from '~/components/NftGenerator.vue'
import { usePreview } from '~/composables/usePreview'

const { previewUrl, viewCollection } = usePreview()
</script>
