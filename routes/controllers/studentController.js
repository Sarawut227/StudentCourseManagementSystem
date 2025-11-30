import { supabase } from "../supabaseClient.js";

export const getAllStudents = async (req, res) => {
  const { data, error } = await supabase.from("students").select("*");

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

export const createStudent = async (req, res) => {
  const { fullname, email, major } = req.body;

  const { data, error } = await supabase
    .from("students")
    .insert([{ fullname, email, major }])
    .select();

  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json(data);
};

export const updateStudent = async (req, res) => {
  const id = req.params.id;
  const { fullname, email, major } = req.body;

  const { data, error } = await supabase
    .from("students")
    .update({ fullname, email, major })
    .eq("id", id)
    .select();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

export const deleteStudent = async (req, res) => {
  const id = req.params.id;

  const { error } = await supabase.from("students").delete().eq("id", id);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Student deleted" });
};
