import type { Metadata } from "next";
import Link from "next/link";
import { Column } from "@/components/Column";
import { IconBack } from "@/components/icons";

export const metadata: Metadata = {
  title: "개인정보처리방침 | crumbit",
  description: "crumbit이 수집하는 정보, 이용 목적, 보관 기간, 삭제 방법을 안내합니다.",
};

const EMAIL = "crumbit.articles.official@gmail.com";
const EFFECTIVE = "2026년 12월 11일";

const H2 = "m-0 text-body-md font-semibold text-on-surface";
const P = "m-0 text-body-sm text-on-surface";
const UL = "m-0 flex list-disc flex-col gap-1.5 pl-5 text-body-sm text-on-surface marker:text-on-surface-muted";

/**
 * 개인정보처리방침. 서비스가 실제로 하는 일만 적는다. (수집 항목은 lib/store.tsx·lib/remote.ts·lib/analytics.ts 기준)
 * 화면의 기능 이름이 아니라 정보의 종류로 적어서, 기능이 바뀔 때마다 이 문서를 고치지 않아도 되게 한다.
 * 수집 항목, 외부 서비스, 보관 방식이 바뀔 때만 같이 고친다.
 */
export default function PrivacyPage() {
  return (
    <Column className="pb-16">
      <div className="sticky top-0 z-30 flex h-14 items-center gap-1 bg-surface pr-5 pl-1">
        <Link
          href="/"
          aria-label="홈으로"
          className="flex size-11 items-center justify-center text-on-surface no-underline"
        >
          <IconBack />
        </Link>
        <h1 className="m-0 text-headline font-bold tracking-headline">개인정보처리방침</h1>
      </div>

      <main className="flex flex-col gap-8 px-5 pt-2">
        <div className="flex flex-col gap-2">
          <p className={P}>
            crumbit(이하 &ldquo;서비스&rdquo;)은 「개인정보 보호법」 등 관련 법령을 지킵니다. 이 방침은 서비스가 어떤
            정보를 왜 수집하고, 얼마나 보관하며, 어떻게 지울 수 있는지 알려 드립니다.
          </p>
          <p className="m-0 text-body-sm text-on-surface-muted">시행일: {EFFECTIVE}</p>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>1. 수집하는 정보</h2>
          <p className={P}>
            서비스는 이름이나 연락처 없이 이용할 수 있습니다. 후기 설문의 경품 추첨에 참여할 때만 휴대폰 번호를 받으며,
            이때는 참여 화면에서 따로 안내하고 동의를 받습니다.
          </p>
          <p className="m-0 text-body-sm font-medium text-on-surface">이용하는 동안 자동으로 만들어지는 정보</p>
          <ul className={UL}>
            <li>임의로 만들어진 이용자 번호(이름·이메일과 연결되지 않는 무작위 번호)</li>
            <li>브라우저·기기 정보(운영체제, 브라우저 종류, 화면 크기, 언어), IP 주소, 접속 시각</li>
            <li>서비스 이용 기록: 방문한 화면, 읽은 글과 읽은 시간, 기능 사용 여부</li>
            <li>
              화면 이용 장면의 재현 기록: 화면에 보인 내용과 터치·클릭·스크롤. 입력란에 쓴 글, 내 생각, 후기 설문의 답변,
              이메일 주소는 가린 채 기록합니다.
            </li>
          </ul>
          <p className="m-0 text-body-sm font-medium text-on-surface">이용자가 직접 남기는 정보</p>
          <ul className={UL}>
            <li>내 생각, 저장한 글, &ldquo;도움이 됐어요&rdquo; 표시, 글에 남긴 별점</li>
            <li>피드백의 유형과 내용</li>
            <li>후기 설문의 답변</li>
          </ul>
          <p className="m-0 text-body-sm font-medium text-on-surface">구글 로그인을 이용하는 경우</p>
          <ul className={UL}>
            <li>이메일 주소, 구글 프로필 이름, 프로필 사진</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>2. 이용 목적</h2>
          <ul className={UL}>
            <li>생각·저장한 글·&ldquo;도움이 됐어요&rdquo; 표시·별점 등 이용자의 기록을 저장하고 다시 보여 주기 위해</li>
            <li>글별 &ldquo;도움이 됐어요&rdquo; 수를 집계하고, 서비스 이용 현황을 분석해 콘텐츠와 기능을 개선하기 위해</li>
            <li>피드백과 문의에 답하고 오류에 대응하기 위해</li>
            <li>후기 설문의 답변을 서비스 개선에 활용하기 위해</li>
            <li>후기 설문의 경품을 추첨하고 기프티콘을 보내기 위해</li>
            <li>부정한 이용을 막고 서비스를 안전하게 운영하기 위해</li>
          </ul>
          <p className={P}>
            이용자가 남긴 생각은 다른 이용자에게 공개되지 않습니다. 운영자는 이 기록을 열람하지 않는 것을 원칙으로
            하며, 오류 대응·문의 처리·법령상 요구 등 꼭 필요한 경우에만 최소한의 범위에서 확인할 수 있습니다. 피드백은
            운영자가 읽고 서비스 개선에 활용합니다.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>3. 보관 기간</h2>
          <ul className={UL}>
            <li>
              <b className="font-semibold">로그인하지 않은 이용자:</b> 임의의 번호에 연결된 기록을 서비스를 운영하는 동안
              보관합니다.
            </li>
            <li>
              <b className="font-semibold">구글 로그인 이용자:</b> 계정을 삭제할 때까지 보관합니다. 프로필의 &ldquo;계정
              삭제&rdquo;를 누르면 계정과 기록이 삭제됩니다.
            </li>
            <li>
              <b className="font-semibold">화면 이용 장면의 재현 기록:</b> 기록한 날부터 1개월 보관한 뒤 삭제됩니다.
            </li>
            <li>
              <b className="font-semibold">피드백:</b> 계정을 삭제해도 서비스 개선을 위해 의견 내용은 남을 수 있습니다. 이때
              작성자(이용자 번호)와의 연결은 끊습니다.
            </li>
            <li>
              <b className="font-semibold">후기 설문의 답변:</b> 계정을 삭제해도 서비스 개선을 위해 답변 내용은 남을 수 있습니다. 이때
              이용자 번호와의 연결은 끊습니다.
            </li>
            <li>
              <b className="font-semibold">경품 추첨의 휴대폰 번호:</b> 당첨되지 않은 참여자의 번호는 추첨 직후, 당첨자의
              번호는 기프티콘을 보낸 직후 지체 없이 파기합니다.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>4. 이용자의 권리와 삭제 방법</h2>
          <p className={P}>
            이용자는 자신의 정보에 대해 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 요청은 아래 문의 이메일로
            보내 주시면 지체 없이 처리합니다.
          </p>
          <ul className={UL}>
            <li>구글 로그인 이용자는 프로필에서 직접 계정을 삭제할 수 있습니다.</li>
            <li>
              브라우저의 사이트 데이터를 지우면 이 기기에 저장된 기록의 사본은 지워지지만, 서버에 저장된 기록은 남아
              있습니다.
            </li>
            <li>
              로그인하지 않은 이용자의 기록은 임의의 번호로 저장돼 있어 운영자가 특정인의 기록을 바로 찾기 어렵습니다.
              삭제를 원하시면 생각의 일부 내용, 작성 시기 등 기록을 확인할 수 있는 정보를 함께 보내 주세요.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>5. 처리 위탁과 국외 이전</h2>
          <p className={P}>서비스를 운영하기 위해 아래 업체를 이용하며, 이용자의 정보가 해당 업체에서 처리·보관됩니다.</p>
          <ul className={UL}>
            <li>
              <b className="font-semibold">Supabase, Inc.</b> 데이터베이스 저장, 익명·구글 로그인 처리
            </li>
            <li>
              <b className="font-semibold">Vercel Inc.</b> 웹사이트 호스팅과 전송
            </li>
            <li>
              <b className="font-semibold">Google LLC</b> 구글 로그인(이용하는 경우)
            </li>
            <li>
              <b className="font-semibold">Mixpanel, Inc. / Amplitude, Inc.</b> 서비스 이용 현황 분석
            </li>
          </ul>
          <p className={P}>
            위 업체의 서버는 국외에 있을 수 있어, 1항의 정보가 서비스를 이용하는 시점에 국외로 전송되어 처리·보관될 수
            있습니다. 이전되는 국가와 업체별 보관 방식은 각 업체의 서비스 설정에 따르며, 궁금하신 점은 문의 이메일로
            알려 주시면 안내해 드립니다.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>6. 쿠키와 브라우저 저장소</h2>
          <p className={P}>
            서비스는 이 기기에 둔 기록의 사본(생각·저장한 글·&ldquo;도움이 됐어요&rdquo; 표시·별점), 로그인 세션, 분석 도구의
            식별자를 브라우저 저장소(로컬 스토리지, 쿠키)에 저장합니다. 브라우저 설정에서 삭제하거나 차단할
            수 있으나, 이 경우 기록이 이어지지 않는 등 일부 기능이 제한될 수 있습니다.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>7. 안전성 확보 조치</h2>
          <ul className={UL}>
            <li>모든 통신은 암호화된 연결(HTTPS)로 이루어집니다.</li>
            <li>데이터베이스는 이용자 본인의 기록만 읽고 쓸 수 있도록 접근을 제한합니다.</li>
            <li>운영자의 접근은 필요한 범위로 제한합니다.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>8. 아동의 개인정보</h2>
          <p className={P}>서비스는 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>9. 개인정보 보호 책임자와 문의</h2>
          <ul className={UL}>
            <li>운영자: crumbit</li>
            <li>
              문의 이메일:{" "}
              <a href={`mailto:${EMAIL}`} className="text-on-surface underline underline-offset-2">
                {EMAIL}
              </a>
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>10. 방침의 변경</h2>
          <p className={P}>
            이 방침의 내용이 바뀌면 이 페이지에 변경된 내용과 시행일을 알려 드립니다.
          </p>
        </section>
      </main>
    </Column>
  );
}
