import { Injectable } from '@nestjs/common';

@Injectable()
export class AiGenerationService {
  /**
   * スカウト文の疑似生成
   * （後から実際の生成AI API連携に書き換えやすいよう、このメソッドにロジックを集約します）
   */
  async generateScoutText(jobDraft: string, conditions: string): Promise<string> {
    // 実際のAI API連携時は、ここでSDKを呼び出します。
    // 例: const response = await this.aiSdk.generate({...});

    // 本演習では要件通り、固定テキストのスカウト文を返します。
    const formattedText = `【IT人材限定スカウト】

拝見した求人ドラフト「${jobDraft}」の内容に大変魅力を感じ、ご連絡いたしました。
特に、今回ご提示いただいた条件「${conditions}」は、弊社の注力分野と強くマッチしております。

まずは選考という形ではなく、カジュアルにお互いの方向性についてお話しする機会をいただけますと幸いです。
ご返信を心よりお待ちしております。`;

    return formattedText;
  }
}