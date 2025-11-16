import Frame from "@/components/layout/Frame";
import { GoogleLoginButton } from "@/components/login/GoogleLoginButton";

export default function Page() {
  return (
    <Frame>
      <div className="flex justify-center items-center h-100">
        <div className="text-center">
          <h1 className="font-bold text-2xl mb-2">GREEN CTF</h1>
          <p className="mb-5">GREEN CTFは、これからCTFを学ぶ初心者さんに向けたサイトです。</p>
          <GoogleLoginButton />
        </div>
      </div>
    </Frame>
  )
}
