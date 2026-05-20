<template>
  <section class="panel">
    <h3>1. 求人ドラフト登録 & スカウト文疑似生成</h3>
    
    <div class="form-group">
      <label for="job-draft">求人ドラフト（必須）</label>
      <textarea 
        id="job-draft" 
        v-model="jobDraft" 
        placeholder="例：【急募】フロントエンドエンジニア。Vue.jsを用いた自社プロダクトの新機能開発をお任せします。モダンな開発環境です..."
      ></textarea>
    </div>

    <div class="form-group">
      <label for="conditions">AI生成条件（任意）</label>
      <input 
        id="conditions" 
        type="text" 
        v-model="conditions" 
        placeholder="例：3年以上の経験者向け、堅すぎずカジュアルな文体、自社開発の魅力をアピール"
      />
    </div>

    <button class="btn-primary" @click="handleGenerate" :disabled="isLoading">
      {{ isLoading ? 'AIスカウト文を生成中...' : '疑似AI生成ボタンを実行' }}
    </button>
  </section>
</template>

<script setup>
import { ref } from 'vue';

// 親コンポーネント(App.vue)に生成完了イベントを伝えるための定義
const emit = defineEmits(['generated']);

const jobDraft = ref('');
const conditions = ref('');
const isLoading = ref(false);

async function handleGenerate() {
  if (!jobDraft.value.trim()) {
    alert('求人ドラフトを入力してください');
    return;
  }

  isLoading.value = true;

  try {
    // バックエンドのNestJS APIを呼び出し
    const response = await fetch('http://localhost:3000/api/scouts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jobDraft: jobDraft.value,
        conditions: conditions.value || '指定なし'
      })
    });

    if (!response.ok) throw new Error('生成に失敗しました');

    const newScout = await response.json();
    
    // フォームをリセット
    jobDraft.value = '';
    conditions.value = '';
    
    // 親コンポーネントにリスト再読み込みを促す
    emit('generated', newScout);
    alert('疑似AIスカウト文の作成（下書き保存）が完了しました！');

  } catch (error) {
    console.error(error);
    alert('バックエンドサーバーとの通信に失敗しました。');
  } finally {
    isLoading.value = false;
  }
}
</script>