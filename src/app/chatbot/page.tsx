// src/app/chatbot/page.tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ChatbotPage() {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Chatbot</CardTitle>
          <CardDescription>
            This is the chatbot page. Content will be added soon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Chatbot functionality will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
