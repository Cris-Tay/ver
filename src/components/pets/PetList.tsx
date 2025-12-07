"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function PetList() {
  const [pets, setPets] = useState<any[]>([]);

  useEffect(() => {
    const fetchPets = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from("pets")
        .select("*")
        .eq("owner_id", user?.id);

      if (!error) setPets(data || []);
    };
    fetchPets();
  }, []);

  return (
    <ul>
      {pets.map((pet) => (
        <li key={pet.id}>
          {pet.name} ({pet.type}) - {pet.birth_date}
        </li>
      ))}
    </ul>
  );
}
