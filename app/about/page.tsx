export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl py-12">
      <h1 className="mb-8 text-2xl font-bold">
        About
      </h1>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold">
          このサイトについて
        </h2>
        <p className="leading-8 text-gray-600">
          Collection Library は、お気に入りのコレクションを
          記録・管理するためのライブラリです。
          コレクションの情報や画像、詳細な説明をまとめて
          自分だけのコレクションライブラリを作成できます。
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold">
          コレクションの登録方法
        </h2>

        <p className="mb-4 leading-8 text-gray-600">
          コレクションは MDX ファイルを使用して管理しています。
          新しいコレクションを追加する場合は、
          以下のルールに従ってファイルを作成してください。
        </p>

        <h3 className="mb-2 font-semibold">
          ファイルの保存場所
        </h3>
        <p className="mb-4">
          <code className="rounded bg-gray-100 px-2 py-1">
            content/collections/
          </code>
        </p>

        <h3 className="mb-2 font-semibold">
          ファイル名のルール
        </h3>
        <p className="mb-4 leading-8 text-gray-600">
          4桁以上の連番と slug を組み合わせて命名します。
        </p>
        <pre className="overflow-x-auto rounded bg-gray-100 p-4 text-sm">
          0001-sample.mdx{"\n"}
          0002-another-sample.mdx
        </pre>

        <h3 className="mb-2 mt-6 font-semibold">
          画像の保存場所
        </h3>
        <p className="leading-8 text-gray-600">
          画像は public/images/ に保存し、
          MDX では /images/ から始まるパスを指定します。
        </p>
      </section>
    </main>
  );
}