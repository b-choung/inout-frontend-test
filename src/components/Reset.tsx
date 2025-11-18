import { mutate } from "swr";
import useSWRMutation from "swr/mutation";
import Button from "./common/Button";
import {
  EP_POINT,
  EP_PURCHASED,
  EP_RESET_DB,
} from "../shared/constant/endpoints";

async function resetFetcher(url: string) {
  const res = await fetch(url, { method: "GET" });
  if (!res.ok) {
    throw new Error("리셋 실패");
  }
  return res.text();
}

export default function Reset() {
  const { trigger } = useSWRMutation(EP_RESET_DB, resetFetcher);

  const onClickReset = async () => {
    try {
      await trigger();
      mutate(EP_POINT);
      mutate(EP_PURCHASED);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Button
      onClick={onClickReset}
      variant="primary"
      className="-mt-0.5 font-cafe text-[11px]"
      width={20}
      height={20}
    >
      R
    </Button>
  );
}
