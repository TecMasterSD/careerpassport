import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Building2 } from "lucide-react";

type Internship = {
  _id: string;
  title: string;
  company: string;
  description: string;
  skills: string[];
  level: "Beginner" | "Intermediate" | "Advanced";
};

export default function Internships() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        const res = await axios.get<Internship[]>("http://localhost:2000/api/internships");
        setInternships(res.data);
      } catch {
        setError("Failed to load internships.");
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  const handleApplyNow = (id: string) => {
    navigate(`/app/companyaply/${id}`);
  };

  if (loading) return <p className="text-center mt-10">Loading internships...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {internships.map((internship) => (
        <Card key={internship._id} className="hover:shadow-lg p-4">
          <CardHeader>
            <CardTitle>{internship.title}</CardTitle>
            <CardDescription>
              <Building2 className="inline-block mr-1" />
              {internship.company}
            </CardDescription>
            <Badge className="mt-2">{internship.level}</Badge>
          </CardHeader>
          <CardContent>
            <p>{internship.description}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {internship.skills.map((skill, idx) => (
                <Badge key={idx}>{skill}</Badge>
              ))}
            </div>
            <Button className="mt-3" onClick={() => handleApplyNow(internship._id)}>
              Apply Now
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
