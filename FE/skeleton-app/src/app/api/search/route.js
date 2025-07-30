export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const keyword = searchParams.get("keyword") || "";

  if (!keyword.trim()) {
    return Response.json([]); // trả về mảng rỗng nếu không có từ khoá
  }

  try {
    const encoded = encodeURIComponent(keyword);
    const res = await fetch(
      `http://10.1.25.25:3001/restaurants/search/${encoded}`
    );

    if (!res.ok) throw new Error("Lỗi từ server nội bộ");

    const data = await res.json();
    return Response.json(data);
  } catch (err) {
    console.error("Lỗi proxy API /api/search:", err);
    return new Response(JSON.stringify({ error: "Không thể fetch từ server" }), {
      status: 500,
    });
  }
}
