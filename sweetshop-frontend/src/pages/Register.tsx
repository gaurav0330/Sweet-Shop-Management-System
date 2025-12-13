import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Register</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Username</Label>
            <Input placeholder="Choose username" />
          </div>

          <div>
            <Label>Password</Label>
            <Input type="password" placeholder="Choose password" />
          </div>

          <Button className="w-full">Register</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
