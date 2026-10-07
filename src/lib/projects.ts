import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { projects as fallbackProjects, type Project } from "@/data/projects";

const fetchProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("order_index", { ascending: true });
  // Only fall back to the bundled list when the database can't be reached —
  // an empty result means every project was deleted or hidden on purpose.
  if (error || !data) return fallbackProjects;
  return data.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    cover: p.cover,
    aspect: p.aspect as Project["aspect"],
    live: p.live_url ?? undefined,
    caseStudy: p.case_study_url ?? undefined,
  }));
};

/** Published projects from the admin, or `null` while loading. */
export const usePublishedProjects = () => {
  const [projects, setProjects] = useState<Project[] | null>(null);
  useEffect(() => {
    let alive = true;
    fetchProjects().then((p) => alive && setProjects(p));
    return () => {
      alive = false;
    };
  }, []);
  return projects;
};
