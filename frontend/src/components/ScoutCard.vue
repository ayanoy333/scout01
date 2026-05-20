<template>
  <div class="scout-card-wrapper" :class="{ 'status-approved': scout.status === 'APPROVED' }">
    
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
      <div>
        <span class="badge" :class="scout.status">{{ statusLabels[scout.status] }}</span>
        <small style="margin-left: 10px; color: #64748b;">ID: {{ scout.id }}</small>
      </div>
      <span v-if="scout.status === 'APPROVED'" class="available-tag">
        ★ 利用可能（最新確定版スカウト文）
      </span>
    </div>

    <div style="font-size: 0.85rem; color: #475569; background: #f8fafc; padding: 10px; border-radius: 4px; margin-bottom: 15px;">
      <strong>求人ドラフト:</strong> {{ scout.jobDraft }} | <strong>条件:</strong> {{ scout.conditions }}
    </div>

    <div v-if="scout.approvedText" class="approved-text-box">
      <strong style="color: #065f46; font-size: 0.85rem; display: block; margin-bottom: 5px;">
        【現在媒体に送信してよい確定文面】
      </strong>
      <p style="margin: 0; white-space: pre-wrap; font-size: 0.95rem;">{{ scout.approvedText }}</p>
    </div>

    <div style="margin-bottom: 15px;">
      <strong style="font-size: 0.85rem; display: block; margin-bottom: 5px; color: #1e293b;">
        【最新の編集・確認内容】
      </strong>
      
      <textarea 
        v-if="currentRole === 'CREATOR' && (scout.status === 'DRAFT' || scout.status === 'REJECTED')"
        v-model="editableText"
        @blur="handleBlurUpdate"
        placeholder="スカウト文を編集できます。枠外をクリックすると自動保存されます。"
        style="min-height: 120px; border-color: #4f46e5;"
      ></textarea>
      
      <div v-else style="background: #ffffff; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; white-space: pre-wrap; font-size: 0.95rem;">
        {{ scout.currentText }}
      </div>
    </div>

    <div style="font-size: 0.85rem; color: #64748b; background: #f1f5f9; padding: 10px; border-radius: 6px; margin-bottom: 15px;">
      <div v-if="scout.salesApprover">
        🟢 <strong>営業承認:</strong> {{ scout.salesApprover }} 
        <span style="margin-left: 10px;">({{ formatDate(scout.salesApprovedAt) }})</span>
      </div>
      <div v-if="scout.adminApprover" style="margin-top: 4px;">
        👑 <strong>最終確認:</strong> {{ scout.adminApprover }} 
        <span style="margin-left: 10px;">({{ formatDate(scout.adminApprovedAt) }})</span>
      </div>
      <div v-if="scout.status === 'REJECTED' && scout.rejectComment" style="margin-top: 4px; color: #dc2626; font-weight: bold;">
        ⚠️ 差戻し理由: {{ scout.rejectComment }}
      </div>
    </div>

    <div style="display: flex; gap: 10px; justify-content: flex-end;">
      
      <button 
        v-if="currentRole === 'CREATOR' && (scout.status === 'DRAFT' || scout.status === 'REJECTED')"
        class="btn-primary"
        @click="submitToSales"
      >
        営業承認を申請する
      </button>

      <template v-if="currentRole === 'SALES' && scout.status === 'PENDING_SALES'">
        <button @click="approveSales" style="background-color: #d97706; color: white;">営業承認して管理者へ</button>
        <button @click="rejectSales" style="background-color: #ef4444; color: white;">差戻し</button>
      </template>

      <template v-if="currentRole === 'ADMIN' && scout.status === 'PENDING_ADMIN'">
        <button @click="approveAdmin" style="background-color: #10b981; color: white;">最終承認（利用可能にする）</button>
        <button @click="rejectAdmin" style="background-color: #ef4444; color: white;">差戻し</button>
      </template>

    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  scout: { type: Object, required: true },
  currentRole: { type: String, required: true }
});

const emit = defineEmits(['refresh']);

// 編集用の一時テキスト（現在のスカウト文で初期化）
const editableText = ref(props.scout.currentText);

// データが外部から変わったら同期する
watch(() => props.scout.currentText, (newVal) => {
  editableText.value = newVal;
});

const statusLabels = {
  DRAFT: '下書き',
  PENDING_SALES: '営業承認待ち',
  PENDING_ADMIN: '管理者承認待ち',
  REJECTED: '差戻し中',
  APPROVED: '管理者承認済'
};

// 日付フォーマット関数
function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleString('ja-JP');
}

// 1. 手動編集時の自動保存（フォーカスが外れた時）
async function handleBlurUpdate() {
  if (editableText.value === props.scout.currentText) return;
  
  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ currentText: editableText.value })
  });
  emit('refresh');
}

// 2. 営業承認への申請
async function submitToSales() {
  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}/submit-sales`, { method: 'PATCH' });
  alert('営業へ承認申請しました。');
  emit('refresh');
}

// 3. 営業承認
async function approveSales() {
  const name = prompt('あなたの名前（営業承認者名）を入力してください:', '営業 鈴木');
  if (name === null) return; // キャンセル
  
  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}/approve-sales`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approverName: name })
  });
  emit('refresh');
}

// 4. 営業差戻し（コメント必須）
async function rejectSales() {
  const comment = prompt('【必須】営業の観点での差戻し理由を入力してください:');
  if (comment === null) return;
  if (!comment.trim()) return alert('差戻し理由は必須です。処理を中断しました。');

  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}/reject-sales`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rejectComment: comment })
  });
  emit('refresh');
}

// 5. 管理者最終承認
async function approveAdmin() {
  const name = prompt('あなたの名前（管理者名）を入力してください:', '管理者 佐藤');
  if (name === null) return;
  
  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}/approve-admin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approverName: name })
  });
  alert('最終承認が完了しました！利用可能文面として確定しました。');
  emit('refresh');
}

// 6. 管理者差戻し（コメント必須）
async function rejectAdmin() {
  const comment = prompt('【必須】管理者観点での最終差戻し理由を入力してください:');
  if (comment === null) return;
  if (!comment.trim()) return alert('差戻し理由は必須です。処理を中断しました。');

  await fetch(`http://localhost:3000/api/scouts/${props.scout.id}/reject-admin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rejectComment: comment })
  });
  emit('refresh');
}
</script>

<style scoped>
.scout-card-wrapper {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}
</style>