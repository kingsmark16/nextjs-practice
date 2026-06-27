"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"

export default function SignUp () {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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
                            <Label htmlFor="name">Name</Label>
                            <Input 
                                id="name"
                                type="text" 
                                placeholder="John Doe" 
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email" 
                                type="email" 
                                placeholder="jj@example.com" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
    P                     <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password" 
                                type="password" 
                                placeholder="********" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </CardContent>

                    <CardFooter>
                        <Button type="submit">Sign Up</Button>
                        <p>
                            Already have an account? <Link href="/signin">Sign In</Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}