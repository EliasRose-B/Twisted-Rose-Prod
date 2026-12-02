import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Badge from "@/components/ui/badge";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Separator from "@/components/ui/separator";

const princibles = [
  {
    title: "What is Twisted Rose Productions?",
    body: "Twisted Rose Productions is a production company that produces Fiction podcasts. They are best known for their podcast series 'Rosen Family Files' In the works they have a fiction podcast based on the Hellborn ttrpg system by Studio Hex.",
  },
  {
    title: "What are our company values?",
    body: "We value artistic integrity and storytelling. We are committed to creating high-quality content that is both entertaining and thought-provoking. ",
  },
  {
    title: "Who is the founder of Twisted Rose Productions?",
    body: "The founder of Twisted Rose Productions is Elias Rose. He is the writer, director and voice of Maiya Rosen in their debut podcast 'Rosen Family Files'",
  },
  {
    title: "What is the goal of Twisted Rose Productions?",
    body: "The goal of Twisted Rose Productions is to tell all the stories that come from the head of our founder Elias Rose.",
  },
];

const questions = [
  {
    value: "Agent",
    q: " How can I contact Twisted Rose Productions?",
    a: "You can contact Twisted Rose Productions by email at info@twistedroseproductions.com. You can also follow us on social media on X (formerly Twitter) at @TwistedRoseProd.",
  },
  {
    value: "Autonomy",
    q: "What is the process of creating a podcast?",
    a: "The process of creating a podcast involves writing a script, editing the script, finding voice actors,recording the audio, editing the audio, and publishing the podcast. The process of creating a podcast is a complex one and involves many steps.",
  },
  {
    value: "Support",
    q: "How can I support Twisted Rose Productions?",
    a: "We are a small team and we rely on the support of our listeners to continue creating content. You can support us by donating to our Patreon or by buying our merchandise. You can also support us by sharing our content with your friends and family. The best way to get spread as a smaller podcast is by word of mouth",
  },
  {
    value: "Control",
    q: "How can I get in touch with Elias Rose?",
    a: "You cannot. He's busy working on something, most likely not any of the podcasts hes making.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="space-y-2">
          <Badge variant="outline">About Twisted Rose Productions</Badge>
          <h1 className="text-4xl font-bold">
            A studio that tells stories.
          </h1>
          <p className="text-lg">
            We are a team of creators who are passionate about telling stories.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {princibles.map((princible) => (
            <Card key={princible.title}>
              <CardHeader>
                <CardTitle className="text-lg font-medium">
                  {princible.title}
                </CardTitle>
              </CardHeader>

              <CardContent>{princible.body}</CardContent>
            </Card>
          ))}
        </div>
        <Separator className="my-8" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
            <p className="text-sm text-muted-foreground">
              Get answers to common questions about our studio.
            </p>
          </div>

          <Accordion defaultValue={["what-is-an-agent"]} className="max-w-lg">
            {questions.map((question) => (
              <AccordionItem key={question.value} value={question.value}>
                <AccordionTrigger>{question.q}</AccordionTrigger>
                <AccordionContent>{question.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </>
  );
}
