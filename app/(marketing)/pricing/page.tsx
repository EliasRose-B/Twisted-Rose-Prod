import { Button, buttonVariants } from "@/components/ui/button";
import Card, {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Badge from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const plans = [
  {
    name: "Bud",
    price: "$5/month",
    details: "Small scale donations, enough to keep things running.",
    features: [
      "Early access to new episodes",
      "Access to behind the scenes content",
      "Access to exclusive bonus content",
      "Access to exclusive extras from Elias himself.",
    ],
    cta: "Get Started",
    href: "/login",
  },
  {
    name: "Opening",
    price: "$25/month",
    details: "A full on subscription, enough to keep things running.",
    features: [
      "Early access to new episodes",
      "Access to behind the scenes content",
      "Access to exclusive bonus content",
      "Access to exclusive extras from Elias himself.",
      "Access to all scripts and bloopers from the podcast(s).",
      "Access to all the extras from the Bud tier.",
    ],
    cta: "Subscribe",
    href: "/login",
  },
  {
    name: "Bloom",
    price: "Custom",
    details: "A full on subscription, enough to keep things running.",
    features: [
      "Early access to new episodes",
      "Access to behind the scenes content",
      "Access to exclusive bonus content",
      "Access to exclusive extras from Elias himself.",
      "Access to all scripts and bloopers from the podcast(s).",
      "Access to all the extras from the Opening tier.",
      "Access to all the extras from the Bloom tier.",
      "Access to exclusive merch from the podcast(s).",
    ],
    cta: "Subscribe",
    href: "/login",
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto px-4 py-10">
        <Badge className="mb-3 " variant="outline">
          Pricing
        </Badge>
        <h1 className="text-4xl font-bold mb-3 text-center">
          Support this nonsense!
        </h1>
        <p className="text-center text-lg">
          Elias is working hard behind the scenes script writing for your new stories. Toss him some cash to keep doing that.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-2xl font-bold mb-3">{plan.price}</p>
              <CardDescription>{plan.details}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({
                    variant: plan.details ? "default" : "outline",
                  }),
                  "w-full",
                )}
                href={plan.href}
              >
                {plan.cta}
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
