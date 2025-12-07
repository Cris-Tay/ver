"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function CreatePetForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [birthDate, setBirthDate] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("pets").insert({
      name,
      type,
      birth_date: birthDate,
      owner_id: user?.id,
    });

    if (error) alert(error.message);
    else alert("Mascota creada ✅");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" />
      <input value={type} onChange={(e) => setType(e.target.value)} placeholder="Tipo (perro, gato...)" />
      <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
      <button type="submit">Crear Mascota</button>
    </form>
  );
}
