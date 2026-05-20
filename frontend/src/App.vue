<template>
  <div class="app-container">
    <RoleSelector v-model="currentRole" />

    <main class="content">
      <ScoutForm 
        v-if="currentRole === 'CREATOR'" 
        @generated="handleGenerated" 
      />

      <ScoutList 
        ref="scoutListRef" 
        :current-role="currentRole" 
      />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import RoleSelector from './components/RoleSelector.vue';
import ScoutForm from './components/ScoutForm.vue';
import ScoutList from './components/ScoutList.vue';

// グローバルな役割状態（初期値は作成者）
const currentRole = ref('CREATOR'); // CREATOR, SALES, ADMIN

// ScoutListコンポーネントの関数を呼び出すための参照(ref)
const scoutListRef = ref(null);

// 新しくスカウト文が生成されたら、一覧リストを最新に更新する
function handleGenerated() {
  if (scoutListRef.value) {
    scoutListRef.value.fetchScouts();
  }
}
</script>

<style>
/* 共通の主要CSSスタイルを読み込み */
@import './assets/main.css';
</style>