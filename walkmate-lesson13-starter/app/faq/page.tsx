export default function FaqPage() {
    return (
      <section aria-labelledby="faq-title" className="rounded-2xl border border-emerald-200 bg-white p-7">
        <h1 id="faq-title" className="text-3xl font-bold">자주 묻는 질문</h1>
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="font-semibold">산책 약속은 어떻게 잡나요?</dt>
            <dd className="mt-1">친구와 만날 장소와 걷기 좋은 시간을 함께 정해요.</dd>
          </div>
          <div>
            <dt className="font-semibold">혼자 시작해도 되나요?</dt>
            <dd className="mt-1">네. 가까운 동네에서 함께 걸을 친구를 찾아볼 수 있어요.</dd>
          </div>
        </dl>
      </section>
    );
  }