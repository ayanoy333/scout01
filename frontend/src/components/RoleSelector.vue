<template>
  <header class="role-header">
    <h2>スカウト文作成・承認ワークフロー</h2>
    
    <div class="role-selector">
      <span>現在の作業ロール: <strong>{{ roleLabels[modelValue] }}</strong></span>
      
      <button 
        class="role-btn" 
        :class="{ active: modelValue === 'CREATOR' }"
        @click="updateRole('CREATOR')"
      >
        作成者
      </button>
      
      <button 
        class="role-btn" 
        :class="{ active: modelValue === 'SALES' }"
        @click="updateRole('SALES')"
      >
        営業承認者
      </button>
      
      <button 
        class="role-btn" 
        :class="{ active: modelValue === 'ADMIN' }"
        @click="updateRole('ADMIN')"
      >
        管理者
      </button>
    </div>
  </header>
</template>

<script setup>
// 親コンポーネント(App.vue)と双方向データバインディング(v-model)するための設定
const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);

// 表示用の日本語ラベル
const roleLabels = {
  CREATOR: '作成者（メンバー）',
  SALES: '営業承認者',
  ADMIN: '最終管理者'
};

// ロールが変更されたら親に通知する
function updateRole(newRole) {
  emit('update:modelValue', newRole);
}
</script>