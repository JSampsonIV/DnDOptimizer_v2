import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

// Define the type for your Character data
interface Character {
  character_id: number;
  name: string;
  // Add other fields from your Character table as needed
}

function App() {
  const [Character, setCharacter] = useState<Character[]>([]);

  useEffect(() => {
    getCharacter();
  }, []);

  async function getCharacter() {
    const { data, error } = await supabase.from("Character").select();
    if (error) {
      console.error("Error fetching characters:", error);
      return;
    }
    if (data) {
      setCharacter(data);
    }
  }

  return (
    <ul>
      {Character.map((cha) => (
        <li key={cha.character_id}>{cha.name}</li>
      ))}
    </ul>
  );
}

export default App;