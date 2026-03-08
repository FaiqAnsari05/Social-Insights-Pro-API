
// api/index.js
export default async function handler(req, res) {
    // 1. Headers for RapidAPI
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Proxy-Secret');

    if (req.method === 'OPTIONS') return res.status(200).end();

    // 2. Security Check
    const secretHeader = req.headers['x-proxy-secret'];
    if (secretHeader !== 'Social_Secret_2026') {
        return res.status(401).json({ success: false, message: 'Unauthorized Access' });
    }

    // 3. Logic: Fetch Social Data (GitHub as Source)
    const { username } = req.query;
    if (!username) {
        return res.status(400).json({ status: "error", message: "Username is required" });
    }

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) throw new Error('User not found');
        
        const data = await response.json();

        // 4. Clean Professional Response
        return res.status(200).json({
            status: "success",
            platform: "GitHub Public Data",
            user_info: {
                full_name: data.name,
                bio: data.bio,
                location: data.location,
                followers: data.followers,
                following: data.following,
                public_repos: data.public_repos,
                profile_pic: data.avatar_url,
                blog: data.blog
            }
        });

    } catch (error) {
        return res.status(404).json({ status: "error", message: "Social profile not found" });
    }
}
