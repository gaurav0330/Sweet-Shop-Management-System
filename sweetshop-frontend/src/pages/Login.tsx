import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Username</Label>
            <Input placeholder="Enter username" />
          </div>

          <div>
            <Label>Password</Label>
            <Input type="password" placeholder="Enter password" />
          </div>

          <Button className="w-full">Login</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
