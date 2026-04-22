import React from "react";
import styled, { keyframes } from "styled-components";
import AppHeader from "../../components/AppHeader";
import { useUser, canPostToFeed } from "../../context/UserContext";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px;`;

const ComposeCard = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 14px 16px;
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 12px;
  cursor: pointer;
  animation: ${fadeUp} 0.35s ease both;
  &:active { background: rgba(255,255,255,.6); }
`;
const ComposeAvi = styled.div<{ $bg: string }>`
  width: 38px; height: 38px; border-radius: 13px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const ComposeText = styled.div`flex: 1; font-size: 13px; color: #b0b4c0; font-weight: 500;`;

const PostCard = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  margin-bottom: 12px;
  overflow: hidden;
  animation: ${fadeUp} 0.35s ease both;
`;
const PostHeader = styled.div`display: flex; align-items: center; gap: 10px; padding: 14px 16px;`;
const Avi = styled.div<{ $bg: string }>`
  width: 38px; height: 38px; border-radius: 13px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const PostInfo = styled.div`flex: 1;`;
const PostAuthor = styled.div`font-size: 13px; font-weight: 700; color: #0d0d1a;`;
const PostTime = styled.div`font-size: 11px; color: #b0b4c0; font-weight: 500;`;
const PostBody = styled.div`padding: 0 16px 14px; font-size: 13px; color: #6b7280; line-height: 1.5; font-weight: 500;`;
const PostImage = styled.div<{ $color: string }>`
  height: 180px; background: ${(p) => p.$color};
  display: flex; align-items: center; justify-content: center;
  font-size: 48px;
`;
const PostActions = styled.div`
  display: flex; border-top: 1px solid rgba(255,255,255,.5); padding: 10px 16px; gap: 20px;
`;
const Action = styled.button`
  font-size: 12px; color: #b0b4c0; font-weight: 600; border: none;
  background: transparent; cursor: pointer; display: flex; align-items: center; gap: 4px;
  font-family: inherit;
`;

const POSTS = [
  { author: "Oakwood Primary", initials: "OP", bg: "#00b5ad", time: "2 hours ago", body: "Reminder: World Book Day is next Thursday! Children are invited to come dressed as their favourite book character. Please ensure costumes are suitable for a full school day.", icon: "\u{1F4DA}", color: "#eff6ff", likes: 12, comments: 4 },
  { author: "Mrs Mitchell", initials: "SM", bg: "#e74c8b", time: "Yesterday", body: "Class 4 had a fantastic science lesson today exploring electricity and circuits. The children showed excellent teamwork and curiosity!", icon: "\u26A1", color: "#fff7ed", likes: 24, comments: 8 },
  { author: "PTA", initials: "PTA", bg: "#f97316", time: "2 days ago", body: "Summer Fair planning meeting this Friday at 3:30pm in the school hall. All parents welcome! We need volunteers for the cake stall.", icon: "\u{1F382}", color: "#fef7fa", likes: 8, comments: 3 },
  { author: "Mr Davies", initials: "MD", bg: "#3b82f6", time: "3 days ago", body: "Year 1 loved their trip to the farm today! We saw pigs, cows, and even got to feed the lambs. Photos will be shared on the school gallery soon.", icon: "\u{1F404}", color: "#f0fdf4", likes: 31, comments: 12 },
];

export default function FeedPage() {
  const { user, role } = useUser();

  return (
    <>
      <AppHeader title="School Feed" showBack />
      <Scroll>
        <Pad>
          {canPostToFeed(role) && (
            <ComposeCard>
              <ComposeAvi $bg={user.color}>{user.initials}</ComposeAvi>
              <ComposeText>Share an update with parents...</ComposeText>
            </ComposeCard>
          )}

          {POSTS.map((p, i) => (
            <PostCard key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <PostHeader>
                <Avi $bg={p.bg}>{p.initials}</Avi>
                <PostInfo>
                  <PostAuthor>{p.author}</PostAuthor>
                  <PostTime>{p.time}</PostTime>
                </PostInfo>
              </PostHeader>
              <PostBody>{p.body}</PostBody>
              <PostImage $color={p.color}>{p.icon}</PostImage>
              <PostActions>
                <Action>{"\u2764\uFE0F"} {p.likes}</Action>
                <Action>{"\u{1F4AC}"} {p.comments}</Action>
                <Action>{"\u{1F517}"} Share</Action>
              </PostActions>
            </PostCard>
          ))}
        </Pad>
      </Scroll>
    </>
  );
}
