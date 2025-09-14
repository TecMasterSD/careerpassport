import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import axios from "axios";

// ✅ Mentor type
type Mentor = {
  id: number;
  name: string;
  title: string;
  company: string;
  experience: string;
  expertise: string[];
  rating: number;
  reviews: number;
  sessions: number;
  location: string;
  bio: string;
  achievements: string[];
  availability: string;
  rate: string;
  avatar: string;
};

// ✅ Sample mentors
const mentors: Mentor[] = [
  {
    id: 1,
    name: "Jawad Ali",
    title: "Senior Software Engineer",
    company: "TecMasterSD",
    experience: "2 years",
    expertise: ["React", "Python", "System Design", "Career Growth"],
    rating: 4.9,
    reviews: 52,
    sessions: 140,
    location: "Pakistan, Karachi",
    bio: "Passionate about helping new developers break into tech in Pakistan. Started from a tier-2 city and now working at Pakistan's largest e-commerce platform.",
    achievements: ["TecMasterSD Senior Engineer", "Tech Lead", "Mentored 60+ developers"],
    availability: "Evenings & Weekends",
    rate: "2,500/hour",
    avatar: "/api/placeholder/100/100",
  },
  {
    id: 2,
    name: "Maaz",
    title: "Marketing Director",
    company: "IBEX",
    experience: "8 years",
    expertise: ["Digital Marketing", "Growth Strategy", "Team Leadership", "Analytics"],
    rating: 4.8,
    reviews: 38,
    sessions: 110,
    location: "Karachi, Port Qasim",
    bio: "Marketing leader with experience scaling Pakistani startups. Love sharing insights on growth marketing in the Pakistani market.",
    achievements: ["Scaled 4 startups", "Marketing Leader Award", "Built teams of 25+"],
    availability: "Flexible",
    rate: "3,000/hour",
    avatar: "/api/placeholder/100/100",
  },
];

type SuccessStory = {
  _id: string;
  mentee?: string; // ✅ made optional
  mentor?: string;
  avatar?: string;
  story?: string;
  duration?: string;
  outcome?: string;
};

// ✅ SuccessStories Component (SAFE)
const SuccessStories: React.FC = () => {
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await axios.get("http://localhost:2000/api/successStories");
        setSuccessStories(response.data);
      } catch (error) {
        console.error("Error fetching success stories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStories();
  }, []);

  if (loading) return <p>Loading stories...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {successStories.map((story) => (
        <Card key={story._id}>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={story.avatar} alt={story.mentee ?? "User"} />
                <AvatarFallback style={{ backgroundColor: "#46FFB420", color: "#46FFB4" }}>
                  {/* ✅ Safe split */}
                  {story.mentee ? story.mentee.split(" ").map((n) => n[0]).join("") : "NA"}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg" style={{ color: "#0A1F44" }}>
                  {story.mentee ?? "Unknown Mentee"}
                </CardTitle>
                <CardDescription>
                  Mentored by {story.mentor ?? "Unknown Mentor"}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* ✅ Safe check before rendering story */}
            {story.story ? (
              <p className="text-sm text-gray-600 italic">"{story.story}"</p>
            ) : (
              <p className="text-gray-400 italic">No story available.</p>
            )}

            <div className="flex items-center justify-between mt-2">
              <span className="text-sm font-semibold" style={{ color: "#46FFB4" }}>
                Outcome:
              </span>
              <Badge variant="secondary" style={{ backgroundColor: "#FFD84D20", color: "#0A1F44" }}>
                {story.duration ?? "N/A"}
              </Badge>
            </div>
            <p className="text-sm font-medium mt-1" style={{ color: "#0A1F44" }}>
              {story.outcome ?? "No outcome provided."}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// ✅ Main Mentorship Component
export function Mentorship() {
  const [activeTab, setActiveTab] = useState("browse");

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3" style={{ backgroundColor: "#f8fafc" }}>
          <TabsTrigger
            value="browse"
            style={activeTab === "browse" ? { backgroundColor: "#267358", color: "white" } : {}}
          >
            Browse Mentors
          </TabsTrigger>
          <TabsTrigger
            value="stories"
            style={activeTab === "stories" ? { backgroundColor: "#267358", color: "white" } : {}}
          >
            Success Stories
          </TabsTrigger>
          <TabsTrigger
            value="become"
            style={activeTab === "become" ? { backgroundColor: "#267358", color: "white" } : {}}
          >
            Become a Mentor
          </TabsTrigger>
        </TabsList>

        {/* Browse Mentors */}
        <TabsContent value="browse" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors.map((mentor) => (
              <Card key={mentor.id}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={mentor.avatar} alt={mentor.name} />
                      <AvatarFallback style={{ backgroundColor: "#46FFB420", color: "#46FFB4" }}>
                        {mentor.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg" style={{ color: "#0A1F44" }}>
                        {mentor.name}
                      </CardTitle>
                      <CardDescription>
                        {mentor.title} at {mentor.company}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 italic">{mentor.bio}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-semibold" style={{ color: "#46FFB4" }}>
                      Rating:
                    </span>
                    <Badge variant="secondary" style={{ backgroundColor: "#FFD84D20", color: "#0A1F44" }}>
                      {mentor.rating} ({mentor.reviews} reviews)
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Success Stories */}
        <TabsContent value="stories" className="space-y-6">
          <SuccessStories />
        </TabsContent>

        {/* Become a Mentor */}
        <TabsContent value="become" className="space-y-6">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl" style={{ color: "#0A1F44" }}>
                  Become a Mentor
                </CardTitle>
                <CardDescription>
                  Share your expertise and help shape the next generation of Pakistani professionals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-gray-600">
                  Application takes about 15 minutes to complete
                </p>
                <div className="text-center">
                  <Button size="lg" style={{ backgroundColor: "#267358", color: "white" }}>
                    Apply to Become a Mentor
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
