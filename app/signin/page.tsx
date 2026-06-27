"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function SignIn () {
    return (
         <div className="flex">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Sign Up
                    </CardTitle>
                    <CardDescription>
                        Create an account to start
                    </CardDescription>
                </CardHeader>

                <form>
                    <CardContent>
                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="jj@example.com" required/>
                        </div>
                        <div>
    P                     <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" placeholder="********" required/>
                        </div>
                    </CardContent>

                    <CardFooter>
                        <Button type="submit">Sign Up</Button>
                        <p>
                            Already have an account? <Link href="/signup">Sign Up</Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}