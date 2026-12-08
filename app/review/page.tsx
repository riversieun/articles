import type { Metadata } from "next";
import { Column } from "@/components/Column";
import { ReviewSurvey } from "@/components/review/ReviewSurvey";

export const metadata: Metadata = { title: "사용 후기 설문 · crumbit" };

/** 사용 후기 설문. 홈의 후기 배너에서 들어온다(탭바 없는 단독 화면). */
export default function ReviewPage() {
  return (
    <Column>
      <ReviewSurvey />
    </Column>
  );
}
