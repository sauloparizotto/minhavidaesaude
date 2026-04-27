"use client";

import { useState } from "react";
import { Shell } from "@/components/Shell";
import { supabase } from "@/lib/supabase";

export default function Exames() {
  const [title, setTitle] = useState("");
  const [examType, setExamType] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState("");

  async function getProfileId() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return null;
    const { data } = await supabase.from("profiles").select("id").eq("user_id", user.id).single();
    return data?.id ?? null;
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const profile_id = await getProfileId();
    if (!profile_id) return setMsg("Perfil não encontrado.");

    let file_url = "";
    if (file) {
      const path = `${profile_id}/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage.from("exams").upload(path, file);
      if (uploadError) return setMsg(uploadError.message);
      file_url = path;
    }

    const { error } = await supabase.from("exams").insert({
      profile_id,
      title,
      exam_type: examType,
      description,
      file_url,
      exam_date: new Date().toISOString().slice(0,10)
    });

    if (error) return setMsg(error.message);
    setMsg("Exame salvo.");
  }

  return (
    <Shell>
      <h1 className="text-3xl font-extrabold text-emerald-950">Exames e documentos</h1>
      <form onSubmit={save} className="mt-6 grid gap-4 rounded-3xl bg-white p-6 shadow-sm border border-emerald-50">
        <div><label>Título</label><input value={title} onChange={e=>setTitle(e.target.value)} required /></div>
        <div><label>Tipo de exame</label><input value={examType} onChange={e=>setExamType(e.target.value)} /></div>
        <div><label>Descrição</label><textarea value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <div><label>Arquivo PDF/imagem</label><input type="file" onChange={e=>setFile(e.target.files?.[0] ?? null)} /></div>
        {msg && <p className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">{msg}</p>}
        <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">Salvar exame</button>
      </form>
    </Shell>
  );
}
