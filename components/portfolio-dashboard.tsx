"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { ArrowDown, ArrowUp, Bitcoin, CheckCircle2, ChevronDown, CircleAlert, Gem, History, Pencil, Plus, RefreshCw, Search, Trash2, TrendingUp, Wallet, X } from "lucide-react";
import { TransactionCreatedTime } from "@/components/transaction-created-time";
import { BottomSheet } from "@/components/bottom-sheet";
import { MoneyCalculatorInput } from "@/components/money-calculator-input";
import { SheetFormActions } from "@/components/sheet-form-actions";
import { PortfolioAssetSheet, type OpeningTrade, assetNames } from "@/components/portfolio-asset-sheet";
import type { AssetKind, ValuedPosition } from "@/features/portfolio/core";
import { goldUnits, summarizePortfolio } from "@/features/portfolio/core";
import { formatDong, formatMarketAmount, sizeForDong } from "@/features/portfolio/display";
import { deletePortfolioPosition, portfolioTrade, savePortfolioFx, savePortfolioSnapshot, updatePortfolioPosition } from "@/features/portfolio/actions";

const money=(n:number)=>formatDong(n);
const decimals=(n:number,max=8)=>new Intl.NumberFormat("vi-VN",{maximumFractionDigits:max}).format(n);
const percent=(n:number)=>`${n>0?"+":""}${new Intl.NumberFormat("vi-VN",{maximumFractionDigits:2}).format(n)}%`;
const kinds:AssetKind[]=["gold","stock","crypto"];
const icons={gold:Gem,stock:TrendingUp,crypto:Bitcoin};
const kindColor:Record<AssetKind,string>={gold:"#D3A23A",stock:"#32B58D",crypto:"#7F97EE"};
const input="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm font-semibold outline-none focus:border-[var(--primary)]";
const label="block text-xs font-bold text-[var(--muted-foreground)]";
const softButton="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-bold transition-colors hover:bg-[var(--muted)]";
const actionButton="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-bold text-white disabled:opacity-60";

function Submit({children,primary=false}:{children:React.ReactNode;primary?:boolean}){
  const {pending}=useFormStatus();
  return <button type="submit" disabled={pending} className={primary?actionButton:softButton}>{pending?"Đang lưu...":children}</button>;
}
function AmountLine({amount,tone="default",size="card"}:{amount:number;tone?:"default"|"income"|"expense";size?:"hero"|"card"|"tile"}){
  const color=tone==="income"?"text-[var(--fin-income)]":tone==="expense"?"text-[var(--fin-expense)]":"text-[var(--foreground)]";
  return <p className={`mt-1 min-w-0 overflow-x-auto whitespace-nowrap font-black leading-tight tracking-tight tabular-nums ${sizeForDong(amount,size)} ${color}`}>
    {money(amount)}
  </p>;
}
export type PortfolioHistory={id:string;side:"buy"|"sell";quantity:string;unit_price:string;fee:string;realized_gain:string|null;traded_at:string;created_at:string;position_id:string};
export type PortfolioSnapshot={snapshot_date:string;estimated_value_vnd:string};

export function PortfolioDashboard({positions,fx,fxSource,manualFx,history,snapshots,openingTrades}:{
  positions:ValuedPosition[];fx:number|null;fxSource:string;manualFx:number|null;
  history:PortfolioHistory[];snapshots:PortfolioSnapshot[];openingTrades:OpeningTrade[];
}){
  const router=useRouter();
  const [refreshing,startRefresh]=useTransition();
  const [filter,setFilter]=useState<"all"|AssetKind>("all");
  const [search,setSearch]=useState("");
  const [goldMode,setGoldMode]=useState<"chi"|"detail">("chi");
  const [assetEditor,setAssetEditor]=useState<"create"|string|null>(null);
  const [tradeEditor,setTradeEditor]=useState<string|null>(null);
  const active=positions.filter(p=>!p.archived);
  const held=active.filter(p=>p.quantityNumber>0);
  const summary=summarizePortfolio(positions);
  const selectedAsset=assetEditor===null||assetEditor==="create"?null:positions.find(p=>p.id===assetEditor)??null;
  const selectedTrade=tradeEditor===null?null:positions.find(p=>p.id===tradeEditor)??null;
  const firstByPosition=new Map(openingTrades.map(t=>[t.position_id,t]));
  const shown=active.filter(p=>(filter==="all"||p.kind===filter)&&`${p.name} ${p.symbol}`.toLowerCase().includes(search.toLowerCase().trim()));
  const priceDate=(value:string)=>{const d=new Date(value);return Number.isNaN(d.getTime())?"":d.toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});};
  const quantity=(p:ValuedPosition)=>p.kind==="gold"?(goldMode==="chi"?`${decimals(p.quantityNumber,1)} chỉ`:goldUnits(p.quantityNumber)):`${decimals(p.quantityNumber,p.kind==="crypto"?12:0)} ${p.kind==="stock"?"CP":p.symbol}`;

  return <div className="space-y-4 sm:space-y-6">
    <section className="rounded-[26px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm sm:p-6">
      <p className="text-[11px] font-black uppercase tracking-[.14em] text-[var(--primary)]">{summary.missing > 0 ? "TỔNG ĐÃ ĐỊNH GIÁ" : "TỔNG TÀI SẢN ĐẦU TƯ"}</p>
      <div className="mt-3 min-w-0 rounded-2xl bg-[var(--muted)]/55 px-3.5 py-4 sm:px-5 sm:py-5">
        <p className="text-xs font-semibold text-[var(--muted-foreground)]">Giá trị hiện tại</p>
        <AmountLine amount={summary.value} size="hero"/>
        <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{held.length} tài sản đang nắm giữ{summary.missing>0?` · ${summary.missing} tài sản chờ giá`:""}</p>
      </div>
      <div className="mt-3 grid grid-cols-[52px_minmax(0,1fr)] gap-2" aria-label="Thao tác tài sản">
        <button type="button" disabled={refreshing} onClick={()=>startRefresh(()=>router.refresh())} title="Làm mới giá thị trường" aria-label="Làm mới giá thị trường" className={`${softButton} min-h-12 !p-0 disabled:opacity-60`}>
          <RefreshCw className={`size-5 ${refreshing?"animate-spin":""}`}/>
        </button>
        <button type="button" onClick={()=>setAssetEditor("create")} className={`${actionButton} min-w-0 w-full`}><Plus className="size-4 shrink-0"/>Thêm tài sản</button>
      </div>

      {summary.missing>0&&<div role="status" className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-3 text-xs leading-5 text-amber-700 dark:text-amber-300"><CircleAlert className="mt-0.5 size-4 shrink-0"/>Danh mục còn {summary.missing} tài sản chưa có giá hoặc tỷ giá hợp lệ. Tổng hiện tại chỉ tính phần đã định giá.</div>}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--muted)]/35 p-3 sm:p-4">
          <p className="text-[11px] leading-4 text-[var(--muted-foreground)]">Giá vốn</p>
          <AmountLine amount={summary.cost} size="tile"/>
        </div>
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--muted)]/35 p-3 sm:p-4">
          <p className="text-[11px] leading-4 text-[var(--muted-foreground)]">Lãi/lỗ tạm tính</p>
          <AmountLine amount={summary.pnl} tone={summary.pnl>=0?"income":"expense"} size="tile"/>
          <p className="mt-1 text-[11px] font-semibold text-[var(--muted-foreground)]">{summary.cost>0?percent(summary.pnl/summary.cost*100):"Chưa có tỷ lệ"}</p>
        </div>
      </div>

      <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-[var(--muted)]" role="img" aria-label="Tỷ trọng danh mục theo giá trị đã định giá">
        {kinds.map(k=><div key={k} style={{width:`${summary.value>0?summary.byKind[k]/summary.value*100:0}%`,backgroundColor:kindColor[k]}}/>) }
      </div>
      <div className="mt-2 space-y-1">{kinds.map(k=>{
        const Icon=icons[k];
        return <button key={k} onClick={()=>setFilter(filter===k?"all":k)} type="button" className="flex min-w-0 w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-[var(--muted)]/60" aria-label={`Lọc ${assetNames[k]}`}>
          <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)]"><Icon className="size-4 shrink-0" style={{color:kindColor[k]}}/>{assetNames[k]}</span>
          <span className="shrink-0 whitespace-nowrap text-sm font-extrabold tabular-nums">{money(summary.byKind[k])}</span>
        </button>;
      })}</div>
    </section>

    <section className="rounded-[26px] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-lg font-black">Danh mục tài sản</h2><p className="mt-1 text-xs text-[var(--muted-foreground)]">Theo dõi tài sản, giá trị hiện tại và lãi/lỗ.</p></div><span className="rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-bold">{active.length} tài sản</span></div>
      <div role="group" aria-label="Lọc loại tài sản" className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
        {(["all",...kinds] as const).map(k=><button type="button" key={k} onClick={()=>setFilter(k)} aria-pressed={filter===k}
          className={`min-h-10 shrink-0 rounded-xl px-3 text-xs font-bold transition-colors ${filter===k?"bg-[var(--primary)] text-white":"bg-[var(--muted)] text-[var(--muted-foreground)]"}`}>
          {k==="all"?"Tất cả":assetNames[k]} <span className="ml-0.5 opacity-70">{k==="all"?active.length:active.filter(p=>p.kind===k).length}</span></button>)}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <label className="relative min-w-[160px] flex-1 sm:max-w-sm"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]"/>
          <input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Tìm tên hoặc mã tài sản" aria-label="Tìm tên hoặc mã tài sản" className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-2 pl-9 pr-3 text-xs outline-none focus:border-[var(--primary)]"/>
        </label>
        {(filter==="gold"||filter==="all")&&held.some(p=>p.kind==="gold")&&<button type="button" onClick={()=>setGoldMode(m=>m==="chi"?"detail":"chi")} className={softButton} title="Đổi cách hiển thị số lượng vàng">{goldMode==="chi"?"Chỉ → Cây / phân":"Cây / phân → Chỉ"}</button>}
      </div>
      {shown.length===0?<div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border)] px-3 py-12 text-center">
        <Wallet className="size-9 text-[var(--muted-foreground)]"/><p className="text-sm font-bold">{active.length?"Không tìm thấy tài sản phù hợp":"Chưa có tài sản đầu tư"}</p>
        <p className="max-w-[270px] text-xs leading-5 text-[var(--muted-foreground)]">{active.length?"Thử đổi bộ lọc hoặc từ khóa tìm kiếm.":"Thêm vàng, cổ phiếu hoặc crypto để bắt đầu theo dõi."}</p>
        {!active.length&&<button type="button" onClick={()=>setAssetEditor("create")} className={`${actionButton} mt-2`}><Plus className="size-4"/>Thêm tài sản đầu tiên</button>}
      </div>:<div className="mt-4 grid gap-3 lg:grid-cols-2">{shown.map(p=>{
        const Icon=icons[p.kind];const hasPrice=p.valueVnd!==null;const gain=(p.pnlVnd??0)>=0;const pnl=p.pnlVnd;
        return <article key={p.id} className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5 sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--muted)]"><Icon className="size-5" style={{color:kindColor[p.kind]}}/></span>
              <div className="min-w-0"><h3 className="truncate text-sm font-black" title={p.name}>{p.name}</h3><p className="mt-1 break-words text-[11px] text-[var(--muted-foreground)]">{p.kind!=="gold"?`${p.symbol} · `:""}{quantity(p)}{p.quantityNumber===0?" · Đã bán hết":""}</p></div>
            </div>
            <button type="button" aria-label={`Sửa tài sản ${p.name}`} onClick={()=>setAssetEditor(p.id)} className={`${softButton} shrink-0`}><Pencil className="size-3.5"/>Sửa</button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="min-w-0 rounded-xl bg-[var(--muted)]/60 px-3 py-3">
              <p className="text-[11px] text-[var(--muted-foreground)]">Giá trị hiện tại</p>
              {p.quantityNumber===0?<AmountLine amount={0}/>:hasPrice?<AmountLine amount={p.valueVnd!}/>:<p className="mt-1 text-sm font-bold text-amber-600 dark:text-amber-300">Thiếu giá</p>}
            </div>
            <div className="min-w-0 rounded-xl bg-[var(--muted)]/60 px-3 py-3">
              <p className="text-[11px] text-[var(--muted-foreground)]">Lãi/lỗ tạm tính</p>
              {p.quantityNumber===0?<p className="mt-1 text-sm font-bold text-[var(--muted-foreground)]">—</p>:pnl===null?<p className="mt-1 text-sm font-bold text-[var(--muted-foreground)]">Chưa có giá</p>:<>
                <AmountLine amount={pnl} tone={gain?"income":"expense"}/>
                {p.costVnd&&p.costVnd>0&&<p className={`mt-0.5 text-[11px] font-semibold ${gain?"text-[var(--fin-income)]":"text-[var(--fin-expense)]"}`}>{percent(pnl/p.costVnd*100)}</p>}
              </>}
            </div>
          </div>
          <div className="mt-3 space-y-1 text-[11px] leading-4 text-[var(--muted-foreground)]">
            <p>Giá vốn bình quân: <strong className="text-[var(--foreground)]">{p.quantityNumber>0?`${formatMarketAmount(p.costNumber/p.quantityNumber,p.quote_currency)}/${p.kind==="gold"?"chỉ":p.kind==="stock"?"CP":"coin"}`:"—"}</strong></p>
            <p>Giá hiện tại: <strong className="text-[var(--foreground)]">{p.quote?`${formatMarketAmount(p.quote.price,p.quote_currency)}/${p.kind==="gold"?"chỉ":p.kind==="stock"?"CP":"coin"}`:"Chưa có giá hợp lệ"}</strong>{p.quote?` · ${p.quote.source}${p.quote.at?` · ${priceDate(p.quote.at)}`:""}`:""}</p>
          </div>
          {!p.quote && p.quoteProblem && <p role="status" className="mt-2 text-[11px] leading-5 text-amber-600 dark:text-amber-300">{p.quoteProblem}</p>}
          {p.quote?.stale && p.quoteProblem && <p role="status" className="mt-2 text-[11px] leading-5 text-amber-600 dark:text-amber-300">{p.quoteProblem} Đang dùng giá dự phòng đã nhập.</p>}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">{hasPrice?<CheckCircle2 className="size-3.5 text-[var(--fin-income)]"/>:<CircleAlert className="size-3.5 text-amber-500"/>}{hasPrice?(p.quote?.stale?"Giá dự phòng":"Đã định giá"):"Chờ cập nhật giá"}</span>
            <button type="button" onClick={()=>setTradeEditor(p.id)} className={softButton}><Plus className="size-3.5"/>Mua / Bán</button>
          </div>
        </article>;
      })}</div>}
    </section>

    <section className="rounded-[26px] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
      <h2 className="text-base font-black">Công cụ danh mục</h2>
      <details className="mt-3 rounded-xl border border-[var(--border)] p-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden"><span>Quy đổi USDT/VND · {fx?formatDong(fx,2):"Thiếu tỷ giá"}</span><ChevronDown className="size-4"/></summary>
        <p className="mt-3 text-xs leading-5 text-[var(--muted-foreground)]">Nguồn: {fxSource}. Nếu nguồn tự động không khả dụng, có thể nhập tỷ giá thủ công.</p>
        <form action={savePortfolioFx} className="mt-3 flex flex-wrap items-end gap-2"><div className="min-w-[160px] flex-1"><label htmlFor="fin-usdt" className={label}>Tỷ giá 1 USDT (VND)</label><MoneyCalculatorInput id="fin-usdt" name="usdt_vnd" defaultValue={manualFx===null?"":String(manualFx)} decimalDigits={4} currencyCode="₫" submissionFormat="vnd" required placeholder="26000" className="mt-1.5"/></div><Submit><RefreshCw className="size-4"/>Lưu tỷ giá</Submit></form>
      </details>
      <details className="mt-2 rounded-xl border border-[var(--border)] p-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden"><span>Biến động giá trị danh mục</span><ChevronDown className="size-4"/></summary>
        <form action={savePortfolioSnapshot} className="mt-3 flex flex-wrap items-center gap-2"><Submit><History className="size-4"/>Lưu thống kê hôm nay</Submit><span className="text-[11px] text-[var(--muted-foreground)]">Chỉ lưu khi tất cả tài sản đang giữ có giá hợp lệ.</span></form>
        {snapshots.length>=2&&(()=>{const values=snapshots.slice(0,30).reverse();const amounts=values.map(s=>Number(s.estimated_value_vnd));const min=Math.min(...amounts),max=Math.max(...amounts);
          const points=amounts.map((v,i)=>`${Math.round(i/Math.max(values.length-1,1)*320)},${Math.round(98-(v-min)/Math.max(max-min,1)*90)}`).join(" ");
          return <svg role="img" aria-label="Lịch sử tổng giá trị tài sản đã lưu" viewBox="0 0 320 105" className="mt-3 h-28 w-full rounded-xl bg-[var(--muted)] p-2"><polyline points={points} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
        })()}
        {snapshots.length===0?<p className="mt-3 text-xs text-[var(--muted-foreground)]">Chưa có thống kê được lưu.</p>:<div className="mt-3 space-y-2">{snapshots.slice(0,8).map(s=><div key={s.snapshot_date} className="flex justify-between gap-3 text-xs"><span>{s.snapshot_date.split("-").reverse().join("/")}</span><strong>{money(Number(s.estimated_value_vnd))}</strong></div>)}</div>}
      </details>
      <details className="mt-2 rounded-xl border border-[var(--border)] p-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden"><span>Giao dịch gần đây ({history.length})</span><ChevronDown className="size-4"/></summary>
        {history.length===0?<p className="mt-3 text-xs text-[var(--muted-foreground)]">Chưa có giao dịch.</p>:<div className="mt-3 space-y-2">{history.slice(0,20).map(t=>{const owner=positions.find(p=>p.id===t.position_id);return <div key={t.id} className="rounded-lg bg-[var(--muted)] px-3 py-2 text-xs"><div className="flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-1">{t.side==="buy"?<ArrowDown className="size-3.5 text-[var(--fin-income)]"/>:<ArrowUp className="size-3.5 text-[var(--fin-expense)]"/>}<strong>{t.side==="buy"?"Mua":"Bán"} {owner?.symbol??"Tài sản"}</strong> · {decimals(Number(t.quantity),12)} × {owner?formatMarketAmount(Number(t.unit_price),owner.quote_currency):"Không rõ đơn vị"}</span><span className="text-[var(--muted-foreground)]">{new Date(t.traded_at).toLocaleDateString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh"})}{t.realized_gain!==null?` · Đã thực hiện: ${owner?formatMarketAmount(Number(t.realized_gain),owner.quote_currency,2):money(Number(t.realized_gain))}`:""}</span></div><TransactionCreatedTime value={t.created_at}/></div>;})}</div>}
      </details>
      {positions.some(p=>p.archived)&&<details className="mt-2 rounded-xl border border-[var(--border)] p-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden"><span>Tài sản lưu trữ ({positions.filter(p=>p.archived).length})</span><ChevronDown className="size-4"/></summary>
        <div className="mt-3 space-y-2">{positions.filter(p=>p.archived).map(p=><div key={p.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2 text-xs"><span>{p.name} · {p.symbol}</span><div className="flex flex-wrap gap-2"><form action={updatePortfolioPosition}><input type="hidden" name="position_id" value={p.id}/><input type="hidden" name="provider" value={p.provider}/><input type="hidden" name="manual_price" value={p.manual_price??""}/><input type="hidden" name="archived" value="0"/><Submit>Khôi phục</Submit></form><form action={deletePortfolioPosition} onSubmit={event=>{if(!window.confirm(`Xóa vĩnh viễn ${p.name}?`))event.preventDefault();}}><input type="hidden" name="position_id" value={p.id}/><input type="hidden" name="position_name" value={p.name}/><button type="submit" className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 text-xs font-bold text-rose-500"><Trash2 className="size-3.5"/>Xóa</button></form></div></div>)}</div>
      </details>}
    </section>

    <PortfolioAssetSheet key={selectedAsset?.id??assetEditor??"closed"} open={assetEditor!==null} onClose={()=>setAssetEditor(null)} asset={selectedAsset} opening={selectedAsset?firstByPosition.get(selectedAsset.id):undefined}/>
    <BottomSheet open={Boolean(selectedTrade)} onClose={()=>setTradeEditor(null)} label={`Mua bán ${selectedTrade?.name??"tài sản"}`} panelClassName="mx-auto max-w-lg sm:mb-4 sm:rounded-3xl">
      {selectedTrade&&<div className="px-4 pb-6 pt-2 sm:px-6"><div className="mb-4 flex items-start justify-between gap-3"><div><p className="text-xs font-bold text-[var(--primary)]">GIAO DỊCH ĐẦU TƯ</p><h2 className="mt-1 text-xl font-black">Mua / Bán {selectedTrade.name}</h2><p className="mt-1 text-xs text-[var(--muted-foreground)]">Đang nắm giữ: {quantity(selectedTrade)}</p></div><button type="button" onClick={()=>setTradeEditor(null)} className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--border)]" aria-label="Đóng"><X className="size-4"/></button></div>
        <form id="portfolio-trade-form" action={portfolioTrade} className="space-y-4"><input type="hidden" name="position_id" value={selectedTrade.id}/>
          <div><label className={label} htmlFor="portfolio-side">Loại giao dịch</label><select id="portfolio-side" name="side" className={input}><option value="buy">Mua thêm</option><option value="sell">Bán bớt</option></select></div>
          <div><label className={label} htmlFor="portfolio-qty">Khối lượng ({selectedTrade.kind==="gold"?"chỉ":selectedTrade.kind==="stock"?"CP":selectedTrade.symbol})</label><input id="portfolio-qty" name="quantity" inputMode="decimal" required placeholder="Ví dụ 1" className={input}/></div>
          <div><label className={label} htmlFor="portfolio-price">Giá / đơn vị ({selectedTrade.quote_currency})</label><MoneyCalculatorInput id="portfolio-price" name="unit_price" decimalDigits={8} currencyCode={selectedTrade.quote_currency==="VND"?"₫":"USDT"} submissionFormat={selectedTrade.quote_currency==="VND"?"vnd":"canonical"} required placeholder="Giá thực tế" className="mt-1.5"/></div>
          <div><label className={label} htmlFor="portfolio-fee">Phí giao dịch ({selectedTrade.quote_currency})</label><MoneyCalculatorInput id="portfolio-fee" name="fee" defaultValue="0" decimalDigits={8} currencyCode={selectedTrade.quote_currency==="VND"?"₫":"USDT"} submissionFormat={selectedTrade.quote_currency==="VND"?"vnd":"canonical"} required placeholder="0" className="mt-1.5"/></div>
          <p className="rounded-xl bg-[var(--muted)] p-3 text-xs leading-5 text-[var(--muted-foreground)]">Mua thêm và bán bớt được lưu vào lịch sử để tính lại giá vốn bình quân.</p>
          <SheetFormActions className="w-full justify-end border-t border-[var(--border)] bg-[var(--card)] px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 sm:px-6"><button type="button" onClick={()=>setTradeEditor(null)} className={softButton}>Hủy</button><button type="submit" form="portfolio-trade-form" className={actionButton}><RefreshCw className="size-4"/>Ghi nhận giao dịch</button></SheetFormActions>
        </form>
      </div>}
    </BottomSheet>
  </div>;
}
