import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-emerald-200 bg-white p-7">
        <h1 className="text-3xl font-bold">동네에서 함께 걷기</h1>
        <p className="mt-3">산책메이트는 함께 걸을 동네 친구를 찾는 서비스입니다.</p>
      </section>
      <section aria-labelledby="features-title">
        <h2 id="features-title" className="mb-3 text-xl font-bold">서비스 특징</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader><CardTitle>동네 기반 매칭</CardTitle></CardHeader>
            <CardContent>가까운 이웃 반려인과 연결됩니다.</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>첫 산책은 동행으로</CardTitle></CardHeader>
            <CardContent>보호자와 함께하는 동행 산책으로 시작합니다.</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>후기로 쌓이는 신뢰</CardTitle></CardHeader>
            <CardContent>산책 후기를 통해 함께 걸을 이웃을 알아봅니다.</CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
