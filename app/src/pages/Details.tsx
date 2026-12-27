import { useParams } from "react-router-dom";
import PagePlaceholder from "@/components/PagePlaceholder";

export default function Details() {
  const { type, id } = useParams<{ type: string; id: string }>();
  return (
    <PagePlaceholder
      title="جزئیات عنوان"
      description={`اطلاعات کامل، تریلر، بازیگران و عناوین مشابه برای ${
        type === "tv" ? "سریال" : "فیلم"
      } با شناسه ${id ?? "—"} اینجا نمایش داده می‌شود. (فاز ۳)`}
    />
  );
}
